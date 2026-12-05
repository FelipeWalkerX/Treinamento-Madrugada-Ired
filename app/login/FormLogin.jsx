"use client";
// formulario de login: manda pra /api/login e vai pro destino que ele devolver
// bibliotecas
import { useState } from "react";

export default function FormLogin() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function entrar(evento) {
    evento.preventDefault();
    if (carregando) return;
    setCarregando(true);
    setErro("");
    try {
      const resposta = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario: usuario, senha: senha }),
      });
      const dados = await resposta.json();
      if (!resposta.ok) {
        setErro(dados.erro || "Não deu pra entrar.");
        setCarregando(false);
      } else {
        // recarrega a pagina inteira pra o cabecalho ja aparecer logado
        window.location.href = dados.destino;
      }
    } catch {
      setErro("Sem conexão com o site. Confira a internet e tente de novo.");
      setCarregando(false);
    }
  }

  return (
    <form onSubmit={entrar} className="form-coluna">
      <label>
        Usuário
        <input
          type="text"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          autoComplete="username"
          autoCapitalize="none"
          required
        />
      </label>
      <label>
        Senha
        <input
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          autoComplete="current-password"
          required
        />
      </label>
      {erro && <p className="aviso-erro">{erro}</p>}
      <button type="submit" disabled={carregando}>
        {carregando ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}
