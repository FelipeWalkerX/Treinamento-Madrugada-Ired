// tela de login (usuario e senha)
// bibliotecas
import { redirect } from "next/navigation";
import { sessaoConferida } from "@/lib/sessao";
import FormLogin from "./FormLogin";

export const metadata = { title: "Entrar — Treinamento de Redes" };

export default async function Login() {
  // quem ja esta logado vai direto pro lugar certo
  const atual = await sessaoConferida();
  if (atual) {
    if (atual.sessao.p === "admin") redirect("/admin");
    redirect(atual.conta.precisaTrocarSenha ? "/trocar-senha" : "/");
  }

  return (
    <div className="caixa tela-login">
      <h1>Entrar</h1>
      <p className="lead">Use o usuário e a senha que o instrutor te passou.</p>
      <FormLogin />
    </div>
  );
}
