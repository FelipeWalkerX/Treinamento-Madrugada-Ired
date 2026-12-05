"use client";
// painel do admin (cadastro, lista e tentativas)
// bibliotecas
import { useState } from "react";
import { useRouter } from "next/navigation";

// chama a API de usuarios e devolve { ok, dados }
async function chamarApi(corpo) {
  try {
    const resposta = await fetch("/api/admin/usuarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(corpo),
    });
    const dados = await resposta.json();
    return { ok: resposta.ok, dados: dados };
  } catch {
    return { ok: false, dados: { erro: "Sem conexão com o site." } };
  }
}

// senha inicial aleatoria (8 caracteres faceis de ditar)
function senhaAleatoria() {
  const letras = "abcdefghjkmnpqrstuvwxyz23456789";
  const valores = new Uint32Array(8);
  crypto.getRandomValues(valores);
  let senha = "";
  for (let i = 0; i < 8; i++) {
    senha = senha + letras[valores[i] % letras.length];
  }
  return senha;
}

export default function PainelAdmin({ participantes, tentativas, atividades }) {
  const router = useRouter();

  // cadastro
  const [novoUsuario, setNovoUsuario] = useState("");
  const [novoNome, setNovoNome] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [erroCadastro, setErroCadastro] = useState("");
  const [criado, setCriado] = useState(null); // { usuario, senha } pra mostrar depois de criar
  const [salvando, setSalvando] = useState(false);

  async function cadastrar(evento) {
    evento.preventDefault();
    if (salvando) return;
    setSalvando(true);
    setErroCadastro("");
    setCriado(null);
    const r = await chamarApi({ acao: "criar", usuario: novoUsuario, nome: novoNome, senha: novaSenha });
    if (!r.ok) {
      setErroCadastro(r.dados.erro || "Não deu pra cadastrar.");
    } else {
      setCriado({ nome: novoNome.trim(), usuario: novoUsuario.trim().toLowerCase(), senha: novaSenha });
      setNovoUsuario("");
      setNovoNome("");
      setNovaSenha("");
      router.refresh(); // atualiza a lista
    }
    setSalvando(false);
  }

  // acoes na lista
  const [confirmando, setConfirmando] = useState(null); // usuario com reset pendente de confirmacao
  const [avisoLista, setAvisoLista] = useState(null); // { usuario, texto }

  async function resetar(usuario) {
    const r = await chamarApi({ acao: "resetar", usuario: usuario });
    setConfirmando(null);
    if (!r.ok) {
      setAvisoLista({ usuario: usuario, texto: r.dados.erro || "Não deu pra resetar." });
    } else {
      setAvisoLista({ usuario: usuario, texto: "Nova senha temporária: " + r.dados.senhaTemporaria });
      router.refresh();
    }
  }

  async function mudarAtivo(usuario, ativar) {
    const r = await chamarApi({ acao: ativar ? "ativar" : "desativar", usuario: usuario });
    if (!r.ok) {
      setAvisoLista({ usuario: usuario, texto: r.dados.erro || "Não deu pra mudar." });
    } else {
      setAvisoLista(null);
      router.refresh();
    }
  }

  // tentativas
  const [filtro, setFiltro] = useState(""); // "" = todas
  const visiveis = [];
  for (const t of tentativas) {
    if (filtro === "" || String(t.semana) === filtro) visiveis.push(t);
  }
  const linkCsv = "/api/admin/csv" + (filtro ? "?semana=" + filtro : "");

  return (
    <>
      {/* cadastrar */}
      <section className="caixa bloco-admin">
        <h2>Cadastrar participante</h2>
        <form onSubmit={cadastrar} className="form-linha">
          <label>
            Nome
            <input type="text" value={novoNome} onChange={(e) => setNovoNome(e.target.value)} placeholder="Maria Souza" required />
          </label>
          <label>
            Usuário
            <input
              type="text"
              value={novoUsuario}
              onChange={(e) => setNovoUsuario(e.target.value)}
              placeholder="maria.souza"
              autoCapitalize="none"
              required
            />
          </label>
          <label>
            Senha inicial
            <span className="com-botao">
              <input type="text" value={novaSenha} onChange={(e) => setNovaSenha(e.target.value)} required />
              <button type="button" className="secundario" onClick={() => setNovaSenha(senhaAleatoria())}>
                Gerar
              </button>
            </span>
          </label>
          <button type="submit" disabled={salvando}>
            {salvando ? "Salvando..." : "Cadastrar"}
          </button>
        </form>
        {erroCadastro && <p className="aviso-erro">{erroCadastro}</p>}
        {criado && (
          <p className="aviso-ok">
            {criado.nome} cadastrado. Passe pra pessoa: usuário <code>{criado.usuario}</code> e senha{" "}
            <code>{criado.senha}</code>. Ela vai trocar a senha no primeiro acesso.
          </p>
        )}
      </section>

      {/* participantes */}
      <section>
        <h2>Participantes ({participantes.length})</h2>
        {participantes.length === 0 ? (
          <p className="lead">Ninguém cadastrado ainda.</p>
        ) : (
          <div className="tabela-rolagem">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Usuário</th>
                  <th>Situação</th>
                  <th>Último acesso</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {participantes.map((p) => (
                  <tr key={p.usuario} className={p.ativo ? "" : "linha-inativa"}>
                    <td>{p.nome}</td>
                    <td>
                      <code>{p.usuario}</code>
                    </td>
                    <td>{!p.ativo ? "Desativado" : p.precisaTrocarSenha ? "Falta criar a senha" : "Ativo"}</td>
                    <td>{p.ultimoAcesso}</td>
                    <td className="acoes">
                      {confirmando === p.usuario ? (
                        <>
                          <button type="button" className="secundario perigo" onClick={() => resetar(p.usuario)}>
                            Confirmar reset
                          </button>
                          <button type="button" className="botao-link" onClick={() => setConfirmando(null)}>
                            cancelar
                          </button>
                        </>
                      ) : (
                        <button type="button" className="secundario" onClick={() => setConfirmando(p.usuario)}>
                          Resetar senha
                        </button>
                      )}
                      <button type="button" className="secundario" onClick={() => mudarAtivo(p.usuario, !p.ativo)}>
                        {p.ativo ? "Desativar" : "Ativar"}
                      </button>
                      {avisoLista && avisoLista.usuario === p.usuario && <div className="aviso-ok">{avisoLista.texto}</div>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* tentativas */}
      <section>
        <h2>Tentativas</h2>
        <div className="barra-filtro">
          <label>
            Atividade{" "}
            <select value={filtro} onChange={(e) => setFiltro(e.target.value)}>
              <option value="">Todas</option>
              {atividades.map((a) => (
                <option key={a.semana} value={String(a.semana)}>
                  Semana {a.semana} — {a.titulo}
                </option>
              ))}
            </select>
          </label>
          <a href={linkCsv} className="botao">
            Exportar CSV{filtro ? " desta atividade" : ""}
          </a>
        </div>

        {visiveis.length === 0 ? (
          <p className="lead">Nenhuma tentativa ainda.</p>
        ) : (
          <div className="tabela-rolagem">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Nome</th>
                  <th>Semana</th>
                  <th>Tentativa</th>
                  <th>Acertos</th>
                  <th>Nota</th>
                </tr>
              </thead>
              <tbody>
                {visiveis.map((t, i) => (
                  <tr key={i}>
                    <td>{t.data}</td>
                    <td>
                      {t.nome} <span className="suave">({t.usuario})</span>
                    </td>
                    <td title={t.atividade}>{t.semana}</td>
                    <td>{t.tentativa}ª</td>
                    <td>
                      {t.acertos}/{t.total}
                    </td>
                    <td className={t.porcentagem >= 70 ? "nota-boa" : "nota-ruim"}>{t.porcentagem}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="suave">As respostas marcadas em cada pergunta e o resumo da IA estão no CSV.</p>
      </section>
    </>
  );
}
