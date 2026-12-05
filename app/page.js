// pagina inicial (lista das semanas)
// bibliotecas
import Link from "next/link";
import { semanas } from "@/conteudo/semanas";
import { estaLiberada } from "@/lib/liberacao";
import { exigirLogin } from "@/lib/sessao";

const NOMES_MODULOS = {
  1: "Módulo 1 — Fundamentos",
  2: "Módulo 2 — Endereçamento, serviços e diagnóstico",
  3: "Encerramento",
};

export default async function Inicio() {
  const { sessao } = await exigirLogin(); // sem login, vai pra /login
  const ehAdmin = sessao.p === "admin"; // admin ve todas as semanas

  // separa as semanas por modulo (1, 2 e 3)
  const porModulo = { 1: [], 2: [], 3: [] };
  for (const semana of semanas) {
    porModulo[semana.modulo].push(semana);
  }

  return (
    <>
      <h1>Treinamento de Redes</h1>
      {ehAdmin && (
        <p className="aviso-admin">
          Você está como admin: todas as semanas aparecem abertas pra você conferir. Nas perguntas, o envio é só teste
          e não é salvo.
        </p>
      )}
      <p className="lead">
        Um curso curto, sem pressa, pra entender o que acontece por trás do nosso trabalho no provedor: por que a
        internet do cliente cai, por que um site não abre, por que o Wi-Fi fica lento.
      </p>

      <section className="caixa">
        <h2>Como funciona</h2>
        <ul>
          <li>
            <strong>Uma semana por vez.</strong> Cada semana é liberada no começo da semana.
          </li>
          <li>
            <strong>Semanas de capítulo:</strong> leia o capítulo, responda as perguntinhas do final (pode refazer
            quantas vezes quiser) e me mande o seu <strong>resumo com suas próprias palavras</strong>.
          </li>
          <li>
            <strong>Semana 4:</strong> checkpoint do Módulo 1, com <strong>2 tentativas</strong>. Precisa de 70% pra
            seguir pro Módulo 2.
          </li>
          <li>
            <strong>Semana 9:</strong> prova final, aplicada presencialmente, com <strong>1 tentativa</strong>.
          </li>
        </ul>
      </section>

      {[1, 2, 3].map((modulo) => (
        <section key={modulo}>
          <h2>{NOMES_MODULOS[modulo]}</h2>
          <ul className="lista-semanas">
            {porModulo[modulo].map((semana) => {
              const liberada = estaLiberada(semana.numero);
              const podeAbrir = liberada || ehAdmin;
              return (
                <li key={semana.numero} className={podeAbrir ? "semana liberada" : "semana bloqueada"}>
                  <span className="numero">Semana {semana.numero}</span>
                  {podeAbrir ? (
                    <Link href={"/semana/" + semana.numero}>{semana.titulo}</Link>
                  ) : (
                    <span className="titulo-bloqueado">🔒 {semana.titulo}</span>
                  )}
                  {ehAdmin && !liberada && <span className="selo-bloqueada">bloqueada pra equipe</span>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
