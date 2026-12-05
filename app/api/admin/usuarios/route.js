// POST /api/admin/usuarios -> criar, resetar, ativar e desativar (so admin)
// bibliotecas
import { sessaoAtual } from "@/lib/sessao";
import { gerarSenhaTemporaria } from "@/lib/senha";
import { buscarUsuario, criarUsuario, definirSenha, limparUsuario, salvarUsuario, usuarioValido } from "@/lib/usuarios";

function erro(mensagem, status) {
  return Response.json({ erro: mensagem }, { status: status });
}

export async function POST(request) {
  const sessao = await sessaoAtual();
  if (!sessao || sessao.p !== "admin") {
    return erro("Só o admin pode fazer isso.", 401);
  }

  let corpo;
  try {
    corpo = await request.json();
  } catch {
    return erro("Envio inválido.", 400);
  }

  const usuario = limparUsuario(corpo.usuario);
  if (!usuarioValido(usuario)) {
    return erro("Usuário inválido: use de 3 a 30 letras minúsculas, números, ponto, traço ou _.", 400);
  }

  // criar
  if (corpo.acao === "criar") {
    const nome = String(corpo.nome || "").trim();
    const senha = String(corpo.senha || "");
    if (nome.length < 2 || nome.length > 80) return erro("Digite o nome da pessoa.", 400);
    if (senha.length < 6) return erro("A senha inicial precisa ter pelo menos 6 caracteres.", 400);
    if (usuario === limparUsuario(process.env.ADMIN_USUARIO)) return erro("Esse usuário é o do admin.", 400);
    if (await buscarUsuario(usuario)) return erro("Já existe alguém com esse usuário.", 409);

    await criarUsuario(usuario, nome, senha);
    return Response.json({ ok: true });
  }

  // as outras acoes precisam de uma conta que ja existe
  const conta = await buscarUsuario(usuario);
  if (!conta) return erro("Usuário não encontrado.", 404);

  // resetar senha
  if (corpo.acao === "resetar") {
    const temporaria = gerarSenhaTemporaria();
    await definirSenha(conta, temporaria, true); // pessoa troca no proximo acesso
    return Response.json({ ok: true, senhaTemporaria: temporaria });
  }

  // ativar / desativar
  if (corpo.acao === "desativar" || corpo.acao === "ativar") {
    conta.ativo = corpo.acao === "ativar";
    await salvarUsuario(conta);
    return Response.json({ ok: true });
  }

  return erro("Ação desconhecida.", 400);
}
