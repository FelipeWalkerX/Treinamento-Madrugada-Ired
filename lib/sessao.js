// sessao de login (cookie assinado, dura 7 dias)
// bibliotecas
import "server-only";
import { createHmac } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { textosIguais } from "@/lib/senha";
import { buscarUsuario } from "@/lib/usuarios";

const NOME_COOKIE = "sessao";
const DURACAO_SEGUNDOS = 7 * 24 * 60 * 60; // 7 dias

function segredo() {
  const s = process.env.SESSAO_SEGREDO;
  if (!s || s.length < 16) {
    throw new Error("Configure SESSAO_SEGREDO (pelo menos 16 caracteres) nas variáveis da Vercel.");
  }
  return s;
}

function assinar(texto) {
  return createHmac("sha256", segredo()).update(texto).digest("base64url");
}

// monta o texto do cookie
function criarToken(dados) {
  const corpo = Buffer.from(JSON.stringify(dados)).toString("base64url");
  return corpo + "." + assinar(corpo);
}

// confere a assinatura e a validade; devolve os dados ou null
function lerToken(token) {
  const partes = String(token || "").split(".");
  if (partes.length !== 2) return null;
  if (!textosIguais(assinar(partes[0]), partes[1])) return null;
  try {
    const dados = JSON.parse(Buffer.from(partes[0], "base64url").toString());
    if (!dados.exp || dados.exp < Math.floor(Date.now() / 1000)) return null;
    return dados;
  } catch {
    return null;
  }
}

// grava o cookie de login (usar em rotas /api)
export async function abrirSessao(usuario, papel, senhaVersao, precisaTrocar) {
  const token = criarToken({
    u: usuario,
    p: papel,
    v: senhaVersao,
    t: precisaTrocar,
    exp: Math.floor(Date.now() / 1000) + DURACAO_SEGUNDOS,
  });
  const jar = await cookies();
  jar.set(NOME_COOKIE, token, {
    httpOnly: true, // o JavaScript da pagina nao consegue ler
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DURACAO_SEGUNDOS,
  });
}

export async function fecharSessao() {
  const jar = await cookies();
  jar.delete(NOME_COOKIE);
}

// le a sessao atual (ou null). Rapido: nao consulta o armazenamento.
export async function sessaoAtual() {
  const jar = await cookies();
  return lerToken(jar.get(NOME_COOKIE)?.value);
}

// sessao + confere se a conta ainda vale (ativa e senha nao resetada)
export async function sessaoConferida() {
  const sessao = await sessaoAtual();
  if (!sessao) return null;
  if (sessao.p === "admin") return { sessao: sessao, conta: null };

  const conta = await buscarUsuario(sessao.u);
  if (!conta || !conta.ativo || conta.senhaVersao !== sessao.v) return null;
  return { sessao: sessao, conta: conta };
}

// para usar nas paginas

// participante logado (admin tambem pode ver o conteudo)
export async function exigirLogin() {
  const atual = await sessaoConferida();
  if (!atual) redirect("/login");
  if (atual.sessao.p === "participante" && atual.conta.precisaTrocarSenha) {
    redirect("/trocar-senha");
  }
  return atual;
}

export async function exigirAdmin() {
  const sessao = await sessaoAtual();
  if (!sessao || sessao.p !== "admin") redirect("/login");
  return sessao;
}
