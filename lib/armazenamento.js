// leitura e gravacao dos dados (Vercel Blob, ou pasta ./dados no PC)
// bibliotecas
import "server-only";
import { put, list, get } from "@vercel/blob";
import { promises as fs } from "fs";
import path from "path";

const PASTA_LOCAL = path.join(process.cwd(), "dados");

// se tem o token do Blob, estamos na Vercel (ou testando com ela)
function usaBlob() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

// funcoes genericas

// grava (ou sobrescreve) um objeto como JSON
export async function gravarJson(caminho, objeto) {
  const conteudo = JSON.stringify(objeto);
  if (usaBlob()) {
    await put(caminho, conteudo, {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
    });
  } else {
    const arquivo = path.join(PASTA_LOCAL, caminho);
    await fs.mkdir(path.dirname(arquivo), { recursive: true });
    await fs.writeFile(arquivo, conteudo, "utf8");
  }
}

// le um JSON; devolve null se nao existir
export async function lerJson(caminho) {
  if (usaBlob()) {
    const resultado = await get(caminho, { access: "private", useCache: false });
    if (!resultado) return null;
    const texto = await new Response(resultado.stream).text();
    return JSON.parse(texto);
  }
  try {
    const texto = await fs.readFile(path.join(PASTA_LOCAL, caminho), "utf8");
    return JSON.parse(texto);
  } catch {
    return null;
  }
}

// acha todos os .json de uma pasta local, entrando nas subpastas
async function arquivosLocais(pasta) {
  const encontrados = [];
  let itens = [];
  try {
    itens = await fs.readdir(pasta, { withFileTypes: true });
  } catch {
    return encontrados; // pasta nao existe
  }
  for (const item of itens) {
    const completo = path.join(pasta, item.name);
    if (item.isDirectory()) {
      const deDentro = await arquivosLocais(completo);
      for (const arquivo of deDentro) encontrados.push(arquivo);
    } else if (item.name.endsWith(".json")) {
      encontrados.push(completo);
    }
  }
  return encontrados;
}

// lista os caminhos de todos os .json que comecam com "prefixo"
export async function listarCaminhos(prefixo) {
  const caminhos = [];
  if (usaBlob()) {
    // o list devolve no maximo 1000 por vez, entao vai paginando
    let cursor = undefined;
    let temMais = true;
    while (temMais) {
      const pagina = await list({ prefix: prefixo, cursor: cursor });
      for (const arquivo of pagina.blobs) {
        caminhos.push(arquivo.pathname);
      }
      cursor = pagina.cursor;
      temMais = pagina.hasMore;
    }
  } else {
    const arquivos = await arquivosLocais(path.join(PASTA_LOCAL, prefixo));
    for (const arquivo of arquivos) {
      // volta pro formato "pasta/arquivo.json" com barra normal
      caminhos.push(path.relative(PASTA_LOCAL, arquivo).split(path.sep).join("/"));
    }
  }
  return caminhos;
}

// respostas

// pasta de uma pessoa numa semana
function pastaRespostas(semana, usuario) {
  return "respostas/semana-" + semana + "/" + usuario + "/";
}

// guarda um envio (precisa ter semana e usuario)
export async function salvarEnvio(envio) {
  const aleatorio = Math.random().toString(36).slice(2, 8);
  const caminho = pastaRespostas(envio.semana, envio.usuario) + Date.now() + "-" + aleatorio + ".json";
  await gravarJson(caminho, envio);
}

// quantas vezes essa pessoa ja enviou essa semana
export async function contarTentativas(semana, usuario) {
  const caminhos = await listarCaminhos(pastaRespostas(semana, usuario));
  return caminhos.length;
}

// todos os envios (do mais antigo pro mais novo)
export async function listarEnvios() {
  const caminhos = await listarCaminhos("respostas/");
  const envios = [];
  for (const caminho of caminhos) {
    const envio = await lerJson(caminho);
    if (envio) envios.push(envio);
  }
  envios.sort(function (a, b) {
    return a.dataHora.localeCompare(b.dataHora);
  });
  return envios;
}
