// troca de senha (obrigatoria no 1º acesso e depois de um reset)
// bibliotecas
import { redirect } from "next/navigation";
import { sessaoConferida } from "@/lib/sessao";
import FormTrocarSenha from "./FormTrocarSenha";

export const metadata = { title: "Trocar senha — Treinamento de Redes" };

export default async function TrocarSenha() {
  const atual = await sessaoConferida();
  if (!atual) redirect("/login");
  if (atual.sessao.p === "admin") redirect("/admin"); // senha do admin fica na Vercel

  const obrigatoria = atual.conta.precisaTrocarSenha;

  return (
    <div className="caixa tela-login">
      <h1>{obrigatoria ? "Crie sua senha" : "Trocar senha"}</h1>
      <p className="lead">
        {obrigatoria
          ? "Primeiro acesso: troque a senha que o instrutor te passou por uma só sua."
          : "Digite a senha atual e a nova."}
      </p>
      <FormTrocarSenha />
    </div>
  );
}
