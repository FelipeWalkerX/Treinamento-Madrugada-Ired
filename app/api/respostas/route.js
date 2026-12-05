// POST /api/respostas -> confere, corrige, salva e devolve a nota
// bibliotecas
import { buscarSemana, REGRAS } from "@/conteudo/semanas";
import { estaLiberada } from "@/lib/liberacao";
import { sessaoConferida } from "@/lib/sessao";
import { salvarEnvio, contarTentativas } from "@/lib/armazenamento";
import { gerarResumoErros } from "@/lib/groq";

const NOTA_MINIMA = 70; // % (no checkpoint, pra seguir pro Modulo 2)
const LETRAS = ["a", "b", "c", "d", "e"];

function erro(mensagem, status) {
  return Response.json({ erro: mensagem }, { status: status });
}

export async function POST(request) {
  // 1) le o corpo
  let corpo;
  try {
    corpo = await request.json();
  } catch {
    return erro("Envio inválido.", 400);
  }

  // 2) confere quem esta logado (so participante responde; admin nao)
  const atual = await sessaoConferida();
  if (!atual || atual.sessao.p !== "participante") {
    return erro("Sua sessão expirou. Faça login de novo.", 401);
  }
  if (atual.conta.precisaTrocarSenha) {
    return erro("Troque sua senha antes de responder.", 403);
  }
  const pessoa = atual.conta;

  // 3) confere a semana (tem que existir, estar liberada e ter perguntas)
  const numero = Number(corpo.semana);
  const semana = buscarSemana(numero);
  if (!semana || !estaLiberada(numero) || semana.perguntas.length === 0) {
    return erro("Essa semana não está aberta pra respostas.", 403);
  }
  const regras = REGRAS[semana.tipo];

  // 4) confere as respostas: TODAS obrigatorias, indice valido
  const respostas = corpo.respostas;
  if (!Array.isArray(respostas) || respostas.length !== semana.perguntas.length) {
    return erro("Responda todas as perguntas antes de enviar.", 400);
  }
  for (let i = 0; i < semana.perguntas.length; i++) {
    const marcada = respostas[i];
    if (!Number.isInteger(marcada) || marcada < 0 || marcada >= semana.perguntas[i].alternativas.length) {
      return erro("Responda todas as perguntas antes de enviar.", 400);
    }
  }

  // 5) limite de tentativas (checkpoint 2x, final 1x)
  const usadas = await contarTentativas(numero, pessoa.usuario);
  if (regras.limiteTentativas !== null && usadas >= regras.limiteTentativas) {
    return erro("Você já usou todas as tentativas desta atividade.", 403);
  }

  // 6) corrige uma por uma
  let acertos = 0;
  const correcao = [];
  const temasErrados = [];
  const resumoCsv = []; // texto tipo "1:b certa | 2:a errada (certa: c)"
  for (let i = 0; i < semana.perguntas.length; i++) {
    const pergunta = semana.perguntas[i];
    const marcada = respostas[i];
    const acertou = marcada === pergunta.correta;

    if (acertou) {
      acertos = acertos + 1;
      resumoCsv.push((i + 1) + ":" + LETRAS[marcada] + " certa");
    } else {
      resumoCsv.push((i + 1) + ":" + LETRAS[marcada] + " errada (certa: " + LETRAS[pergunta.correta] + ")");
      if (pergunta.tema) temasErrados.push(pergunta.tema);
    }

    correcao.push({
      acertou: acertou,
      marcada: marcada,
      correta: pergunta.correta,
      explicacao: pergunta.explicacao,
    });
  }

  const total = semana.perguntas.length;
  const porcentagem = Math.round((acertos / total) * 100);

  // 7) resumo dos erros com IA (so checkpoint e final)
  let resumoIA = "";
  if (regras.resumoIA) {
    resumoIA = await gerarResumoErros({
      primeiroNome: pessoa.nome.split(" ")[0],
      atividade: semana.titulo,
      porcentagem: porcentagem,
      temasErrados: temasErrados,
    });
  }

  // 8) guarda o envio (vira uma linha do CSV)
  const tentativa = usadas + 1;
  try {
    await salvarEnvio({
      dataHora: new Date().toISOString(),
      usuario: pessoa.usuario,
      nome: pessoa.nome,
      semana: numero,
      atividade: semana.titulo,
      tentativa: tentativa,
      acertos: acertos,
      total: total,
      porcentagem: porcentagem,
      respostas: resumoCsv.join(" | "),
      resumoIA: resumoIA,
    });
  } catch (e) {
    console.error("Falha ao salvar envio:", e);
    return erro("Não consegui salvar suas respostas. Tente de novo em instantes.", 500);
  }

  // 9) monta a resposta pra tela
  let aprovado = null;
  if (semana.tipo === "checkpoint") {
    aprovado = porcentagem >= NOTA_MINIMA;
  }
  let restantes = null;
  if (regras.limiteTentativas !== null) {
    restantes = regras.limiteTentativas - tentativa;
  }

  const devolver = {
    acertos: acertos,
    total: total,
    porcentagem: porcentagem,
    aprovado: aprovado,
    notaMinima: NOTA_MINIMA,
    tentativasRestantes: restantes,
    resumoIA: resumoIA,
  };
  // gabarito SO nas semanas de capitulo
  if (regras.mostraGabarito) {
    devolver.correcao = correcao;
  }
  return Response.json(devolver);
}
