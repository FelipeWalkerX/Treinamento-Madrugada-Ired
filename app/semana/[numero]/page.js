// pagina de uma semana (texto + perguntas)
// bibliotecas
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { buscarSemana, perguntasSemGabarito, semanas, REGRAS } from "@/conteudo/semanas";
import { estaLiberada } from "@/lib/liberacao";
import { exigirLogin } from "@/lib/sessao";
import { contarTentativas } from "@/lib/armazenamento";
import Questionario from "./Questionario";

export default async function PaginaSemana({ params }) {
  const { sessao, conta } = await exigirLogin(); // sem login, vai pra /login
  const { numero } = await params;
  const n = Number(numero);
  const semana = buscarSemana(n);
  if (!semana) {
    notFound();
  }

  const ehAdmin = sessao.p === "admin"; // admin ve tudo, liberado ou nao
  const liberada = estaLiberada(n);

  // semana ainda fechada: mostra so o aviso
  if (!liberada && !ehAdmin) {
    return (
      <>
        <p className="voltar">
          <Link href="/">← Voltar</Link>
        </p>
        <div className="caixa bloqueio">
          <h1>🔒 Semana {n} ainda não foi liberada</h1>
          <p>Ela abre no começo da semana. Enquanto isso, revise o que já foi liberado.</p>
        </div>
      </>
    );
  }

  const temProxima = n < semanas.length && (ehAdmin || estaLiberada(n + 1));

  // quantas tentativas essa pessoa ja usou aqui (admin nao conta)
  let tentativasUsadas = 0;
  if (!ehAdmin && semana.perguntas.length > 0) {
    tentativasUsadas = await contarTentativas(n, conta.usuario);
  }

  return (
    <>
      <p className="voltar">
        <Link href="/">← Voltar</Link>
      </p>
      <p className="etiqueta">
        Semana {n}
        {semana.modulo <= 2 ? " · Módulo " + semana.modulo : ""}
        {ehAdmin && !liberada && <span className="selo-bloqueada">Ainda bloqueada pra equipe</span>}
      </p>
      <h1>{semana.titulo}</h1>

      <article className="texto">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{semana.texto}</ReactMarkdown>
      </article>

      {semana.perguntas.length > 0 && (
        <Questionario
          semana={n}
          tipo={semana.tipo}
          perguntas={perguntasSemGabarito(semana)}
          nome={ehAdmin ? "Instrutor" : conta.nome}
          tentativasUsadasInicial={tentativasUsadas}
          limite={ehAdmin ? null : REGRAS[semana.tipo].limiteTentativas}
          modoTeste={ehAdmin}
        />
      )}

      {semana.tipo === "capitulo" && (
        <div className="caixa lembrete">
          <strong>Não esqueça:</strong> além das perguntas, mande o seu resumo deste capítulo com suas próprias
          palavras.
        </div>
      )}

      <nav className="navegacao">
        {n > 1 ? <Link href={"/semana/" + (n - 1)}>← Semana {n - 1}</Link> : <span />}
        {temProxima ? <Link href={"/semana/" + (n + 1)}>Semana {n + 1} →</Link> : <span />}
      </nav>
    </>
  );
}
