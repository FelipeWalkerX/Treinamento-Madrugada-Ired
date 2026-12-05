// POST /api/login -> confere usuario e senha e abre a sessao
// bibliotecas
import { abrirSessao } from "@/lib/sessao";
import { conferirSenha, textosIguais } from "@/lib/senha";
import { buscarUsuario, limparUsuario, salvarUsuario } from "@/lib/usuarios";

const ERRO_LOGIN = "Usuário ou senha incorretos.";

export async function POST(request) {
  let corpo;
  try {
    corpo = await request.json();
  } catch {
    return Response.json({ erro: "Envio inválido." }, { status: 400 });
  }

  const usuario = limparUsuario(corpo.usuario);
  const senha = String(corpo.senha || "");
  if (usuario.length === 0 || senha.length === 0) {
    return Response.json({ erro: "Preencha usuário e senha." }, { status: 400 });
  }

  // 1) e o admin?
  const adminUsuario = limparUsuario(process.env.ADMIN_USUARIO);
  const adminSenha = process.env.ADMIN_SENHA;
  if (adminUsuario && adminSenha && usuario === adminUsuario) {
    if (!textosIguais(senha, adminSenha)) {
      return Response.json({ erro: ERRO_LOGIN }, { status: 401 });
    }
    await abrirSessao(usuario, "admin", 0, false);
    return Response.json({ destino: "/admin" });
  }

  // 2) e um participante?
  const conta = await buscarUsuario(usuario);
  // mesma mensagem pra usuario inexistente e senha errada
  if (!conta || !conferirSenha(senha, conta.senhaHash)) {
    return Response.json({ erro: ERRO_LOGIN }, { status: 401 });
  }
  if (!conta.ativo) {
    return Response.json({ erro: "Seu acesso está desativado. Fale com o instrutor." }, { status: 403 });
  }

  // registra o ultimo acesso (aparece no /admin)
  conta.ultimoAcesso = new Date().toISOString();
  await salvarUsuario(conta);

  await abrirSessao(conta.usuario, "participante", conta.senhaVersao, conta.precisaTrocarSenha);
  return Response.json({ destino: conta.precisaTrocarSenha ? "/trocar-senha" : "/" });
}
