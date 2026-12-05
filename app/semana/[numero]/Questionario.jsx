"use client";
// perguntas do fim da semana (roda no navegador, quem corrige e o servidor)
// bibliotecas
import { useState } from "react";

const LETRAS = ["a", "b", "c", "d", "e"];

function listaVazia(tamanho) {
  const vazio = [];
  for (let i = 0; i < tamanho; i++) {
    vazio.push(null);
  }
  return vazio;
}

export default function Questionario({ semana, tipo, perguntas, nome, tentativasUsadasInicial, limite, modoTeste }) {
  const [tentativasUsadas, setTentativasUsadas] = useState(tentativasUsadasInicial);
  const [marcadas, setMarcadas] = useState(() => listaVazia(perguntas.length));
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [resultado, setResultado] = useState(null);

  // responder
  function marcar(indicePergunta, indiceAlternativa) {
    if (resultado) return; // depois de enviar, nao muda mais
    const copia = marcadas.slice();
    copia[indicePergunta] = indiceAlternativa;
    setMarcadas(copia);
  }

  let respondidas = 0;
  for (const m of marcadas) {
    if (m !== null) respondidas = respondidas + 1;
  }
  const todasRespondidas = respondidas === perguntas.length;

  async function enviar(evento) {
    evento.preventDefault();
    if (!todasRespondidas || carregando) return;
    setCarregando(true);
    setErro("");
    try {
      const resposta = await fetch("/api/respostas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ semana: semana, respostas: marcadas }),
      });
      const dados = await resposta.json();
      if (!resposta.ok) {
        setErro(dados.erro || "Algo deu errado. Tente de novo.");
      } else {
        setResultado(dados);
        // atualiza a contagem de tentativas da tela
        setTentativasUsadas(tentativasUsadas + 1);
        const topo = document.getElementById("questionario").offsetTop - 20;
        window.scrollTo({ top: topo, behavior: "smooth" });
      }
    } catch {
      setErro("Sem conexão com o site. Confira a internet e tente de novo.");
    }
    setCarregando(false);
  }

  // limpa tudo pra responder de novo
  function responderDeNovo() {
    setResultado(null);
    setMarcadas(listaVazia(perguntas.length));
    setErro("");
  }

  const titulo = tipo === "checkpoint" ? "Checkpoint" : tipo === "final" ? "Prova final" : "Perguntinhas da semana";

  const esgotou = limite !== null && tentativasUsadas >= limite; // limite null = sem limite

  // ja usou todas as tentativas (e nao acabou de enviar)
  if (esgotou && !resultado) {
    return (
      <section id="questionario" className="questionario">
        <h2>{titulo}</h2>
        <div className="caixa lembrete">
          <strong>{nome.split(" ")[0]}</strong>, você já fez esta atividade ({tentativasUsadas} de {limite}{" "}
          {limite === 1 ? "tentativa" : "tentativas"}). Sua nota já está com o instrutor.
        </div>
      </section>
    );
  }

  // tela das perguntas
  return (
    <section id="questionario" className="questionario">
      <h2>{titulo}</h2>
      {modoTeste && (
        <p className="aviso-admin">
          Modo teste do admin: sem limite de tentativas, mostra o gabarito e nada vai pro CSV.
        </p>
      )}
      <p className="quem">
        Respondendo como <strong>{nome}</strong>
        {limite !== null && !resultado && (
          <> · tentativa {tentativasUsadas + 1} de {limite}</>
        )}
      </p>

      {resultado && (
        <div className={"placar " + (resultado.porcentagem < resultado.notaMinima ? "placar-ruim" : "placar-bom")}>
          <div className="placar-numero">{resultado.porcentagem}%</div>
          <div>
            Você acertou <strong>{resultado.acertos}</strong> de <strong>{resultado.total}</strong>.
            {resultado.aprovado === true && " Passou no checkpoint! Bora pro Módulo 2."}
            {resultado.aprovado === false && " Ficou abaixo de " + resultado.notaMinima + "%."}
            <div className="placar-obs">
              {resultado.modoTeste ? "Teste do admin: nada foi salvo." : "Suas respostas foram registradas."}
              {resultado.tentativasRestantes !== null &&
                (resultado.tentativasRestantes > 0
                  ? " Você ainda tem " + resultado.tentativasRestantes + " tentativa."
                  : " Você não tem mais tentativas.")}
            </div>
          </div>
        </div>
      )}

      {resultado && resultado.resumoIA && (
        <div className="caixa resumo-ia">
          <strong>O que revisar</strong>
          <p>{resultado.resumoIA}</p>
        </div>
      )}

      {/* checkpoint/final: depois de enviar, as perguntas somem (nao mostra gabarito) */}
      {!(resultado && !resultado.correcao) && (
        <form onSubmit={enviar}>
          <ol className="perguntas">
            {perguntas.map((pergunta, i) => {
              const correcao = resultado && resultado.correcao ? resultado.correcao[i] : null;
              return (
                <li key={i} className={correcao ? (correcao.acertou ? "certa" : "errada") : ""}>
                  <p className="enunciado">
                    {pergunta.enunciado}
                    {correcao && <span className="selo">{correcao.acertou ? "✔ Acertou" : "✘ Errou"}</span>}
                  </p>
                  {pergunta.alternativas.map((alternativa, j) => {
                    let classe = "alternativa";
                    if (correcao && j === correcao.correta) classe = classe + " alt-correta";
                    if (correcao && j === correcao.marcada && !correcao.acertou) classe = classe + " alt-errada";
                    return (
                      <label key={j} className={classe}>
                        <input
                          type="radio"
                          name={"p" + i}
                          checked={marcadas[i] === j}
                          onChange={() => marcar(i, j)}
                          disabled={Boolean(resultado)}
                        />
                        <span>
                          {LETRAS[j]}) {alternativa}
                        </span>
                      </label>
                    );
                  })}
                  {correcao && <p className="explicacao">{correcao.explicacao}</p>}
                </li>
              );
            })}
          </ol>

          {erro && <p className="aviso-erro">{erro}</p>}

          {!resultado && (
            <>
              {!todasRespondidas && (
                <p className="placar-obs">Todas as perguntas são obrigatórias. Só conta quando você envia.</p>
              )}
              <button type="submit" disabled={!todasRespondidas || carregando}>
                {carregando
                  ? tipo === "capitulo"
                    ? "Enviando..."
                    : "Corrigindo e montando seu resumo..."
                  : "Enviar respostas (" + respondidas + "/" + perguntas.length + ")"}
              </button>
            </>
          )}
        </form>
      )}

      {/* refazer: livre nos capitulos; no checkpoint, so se ainda sobrou tentativa */}
      {resultado && (resultado.tentativasRestantes === null || resultado.tentativasRestantes > 0) && (
        <button type="button" onClick={responderDeNovo} className="refazer">
          {resultado.tentativasRestantes === null ? "Responder de novo" : "Fazer a última tentativa"}
        </button>
      )}
    </section>
  );
}
