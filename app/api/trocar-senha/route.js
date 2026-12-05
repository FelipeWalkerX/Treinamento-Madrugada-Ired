// POST /api/trocar-senha -> troca a senha de quem esta logado
// bibliotecas
import { abrirSessao, sessaoConferida } from "@/lib/sessao";
import { conferirSenha } from "@/lib/senha";
import { definirSenha } from "@/lib/usuarios";

export async function POST(request) {
  const atual = await sessaoConferida();
  if (!atual || atual.sessao.p !== "participante") {
    return Response.json({ erro: "Faça login de novo." }, { status: 401 });
  }

  let corpo;
  try {
    corpo = await request.json();
  } catch {
    return Response.json({ erro: "Envio inválido." }, { status: 400 });
  }

  const conta = atual.conta;
  const senhaAtual = String(corpo.senhaAtual || "");
  const novaSenha = String(corpo.novaSenha || "");

  if (!conferirSenha(senhaAtual, conta.senhaHash)) {
    return Response.json({ erro: "A senha atual está errada." }, { status: 400 });
  }
  if (novaSenha.length < 6 || novaSenha.length > 100) {
    return Response.json({ erro: "A nova senha precisa ter pelo menos 6 caracteres." }, { status: 400 });
  }
  if (novaSenha === senhaAtual) {
    return Response.json({ erro: "A nova senha precisa ser diferente da atual." }, { status: 400 });
  }

  const nova = await definirSenha(conta, novaSenha, false);
  // a versao da senha mudou: abre uma sessao nova ja com ela
  await abrirSessao(nova.usuario, "participante", nova.senhaVersao, false);
  return Response.json({ destino: "/" });
}
