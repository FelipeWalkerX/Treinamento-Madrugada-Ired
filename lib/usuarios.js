// contas dos participantes (usuarios/<usuario>.json)
// bibliotecas
import "server-only";
import { gravarJson, lerJson, listarCaminhos } from "@/lib/armazenamento";
import { gerarHash } from "@/lib/senha";

// usuario: minusculo, so letras, numeros, ponto, traco e _
export function limparUsuario(usuario) {
  return String(usuario || "").trim().toLowerCase();
}

export function usuarioValido(usuario) {
  return /^[a-z0-9._-]{3,30}$/.test(usuario);
}

function caminhoDe(usuario) {
  return "usuarios/" + usuario + ".json";
}

export async function buscarUsuario(usuario) {
  const limpo = limparUsuario(usuario);
  if (!usuarioValido(limpo)) return null;
  return await lerJson(caminhoDe(limpo));
}

export async function salvarUsuario(conta) {
  await gravarJson(caminhoDe(conta.usuario), conta);
}

// todos os participantes, em ordem de nome
export async function listarUsuarios() {
  const caminhos = await listarCaminhos("usuarios/");
  const contas = [];
  for (const caminho of caminhos) {
    const conta = await lerJson(caminho);
    if (conta) contas.push(conta);
  }
  contas.sort(function (a, b) {
    return a.nome.localeCompare(b.nome, "pt-BR");
  });
  return contas;
}

// cria a conta com senha inicial (a pessoa troca no 1º acesso)
export async function criarUsuario(usuario, nome, senhaInicial) {
  const conta = {
    usuario: usuario,
    nome: nome,
    senhaHash: gerarHash(senhaInicial),
    senhaVersao: 1,
    precisaTrocarSenha: true,
    ativo: true,
    criadoEm: new Date().toISOString(),
    ultimoAcesso: null,
  };
  await salvarUsuario(conta);
  return conta;
}

// troca a senha (temporaria = true quando o admin reseta)
export async function definirSenha(conta, novaSenha, temporaria) {
  conta.senhaHash = gerarHash(novaSenha);
  conta.senhaVersao = (conta.senhaVersao || 1) + 1; // derruba as sessoes antigas
  conta.precisaTrocarSenha = temporaria;
  await salvarUsuario(conta);
  return conta;
}
