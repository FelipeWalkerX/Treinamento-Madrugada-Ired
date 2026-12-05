"use client";
// formulario da troca de senha
// bibliotecas
import { useState } from "react";

export default function FormTrocarSenha() {
  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function salvar(evento) {
    evento.preventDefault();
    if (carregando) return;
    setErro("");

    // confere no navegador antes de mandar
    if (novaSenha.length < 6) {
      setErro("A nova senha precisa ter pelo menos 6 caracteres.");
      return;
    }
    if (novaSenha !== confirmar) {
      setErro("A confirmação não bate com a nova senha.");
      return;
    }

    setCarregando(true);
    try {
      const resposta = await fetch("/api/trocar-senha", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ senhaAtual: senhaAtual, novaSenha: novaSenha }),
      });
      const dados = await resposta.json();
      if (!resposta.ok) {
        setErro(dados.erro || "Não deu pra trocar a senha.");
        setCarregando(false);
      } else {
        window.location.href = dados.destino;
      }
    } catch {
      setErro("Sem conexão com o site. Confira a internet e tente de novo.");
      setCarregando(false);
    }
  }

  return (
    <form onSubmit={salvar} className="form-coluna">
      <label>
        Senha atual
        <input type="password" value={senhaAtual} onChange={(e) => setSenhaAtual(e.target.value)} autoComplete="current-password" required />
      </label>
      <label>
        Nova senha (mínimo 6 caracteres)
        <input type="password" value={novaSenha} onChange={(e) => setNovaSenha(e.target.value)} autoComplete="new-password" required />
      </label>
      <label>
        Repita a nova senha
        <input type="password" value={confirmar} onChange={(e) => setConfirmar(e.target.value)} autoComplete="new-password" required />
      </label>
      {erro && <p className="aviso-erro">{erro}</p>}
      <button type="submit" disabled={carregando}>
        {carregando ? "Salvando..." : "Salvar nova senha"}
      </button>
    </form>
  );
}
