// resumo dos erros com o Groq (recebe so os temas, nunca o gabarito)
// bibliotecas
import "server-only";

const URL_GROQ = process.env.GROQ_URL || "https://api.groq.com/openai/v1/chat/completions"; // GROQ_URL so pra testes
const MODELO_PADRAO = "llama-3.3-70b-versatile";
const TEMPO_LIMITE_MS = 15000;

// resumo sem IA (plano B)
function resumoSimples(temasErrados) {
  if (temasErrados.length === 0) {
    return "Você acertou todas! Mandou muito bem.";
  }
  let texto = "Vale revisar estes assuntos: ";
  texto = texto + temasErrados.join("; ") + ".";
  texto = texto + " Releia o resumo do fim de cada capítulo e traga suas dúvidas.";
  return texto;
}

// gera o resumo. Recebe { primeiroNome, atividade, porcentagem, temasErrados }
export async function gerarResumoErros(dados) {
  // tira temas repetidos (duas perguntas do mesmo assunto)
  const temas = [];
  for (const tema of dados.temasErrados) {
    if (!temas.includes(tema)) temas.push(tema);
  }

  if (temas.length === 0) {
    return "Você acertou todas! Mandou muito bem, " + dados.primeiroNome + ".";
  }

  const chave = process.env.GROQ_API_KEY;
  if (!chave) {
    return resumoSimples(temas);
  }

  const instrucoes =
    "Você é instrutor de um treinamento básico de redes para atendentes de suporte de um provedor de internet. " +
    "Escreva em português do Brasil, num tom direto e encorajador, um resumo curto (3 a 5 frases, sem listas) " +
    "dos assuntos que a pessoa precisa revisar, dizendo em qual capítulo cada um está. " +
    "Regras: não explique o conceito a ponto de entregar a resposta; não cite número de questão; " +
    "não invente assuntos além dos informados; não use markdown.";

  let lista = "";
  for (const tema of temas) {
    lista = lista + "- " + tema + "\n";
  }
  const pedido =
    "Nome: " + dados.primeiroNome + "\n" +
    "Atividade: " + dados.atividade + "\n" +
    "Nota: " + dados.porcentagem + "%\n" +
    "Assuntos em que errou:\n" + lista;

  // corta a chamada se passar do tempo limite
  const controle = new AbortController();
  const timer = setTimeout(() => controle.abort(), TEMPO_LIMITE_MS);

  try {
    const resposta = await fetch(URL_GROQ, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + chave,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODELO || MODELO_PADRAO,
        temperature: 0.4,
        max_tokens: 350,
        messages: [
          { role: "system", content: instrucoes },
          { role: "user", content: pedido },
        ],
      }),
      signal: controle.signal,
    });

    if (!resposta.ok) {
      console.error("Groq respondeu", resposta.status, await resposta.text());
      return resumoSimples(temas);
    }

    const json = await resposta.json();
    const texto = json.choices && json.choices[0] && json.choices[0].message ? json.choices[0].message.content : "";
    if (!texto || texto.trim().length === 0) {
      return resumoSimples(temas);
    }
    return texto.trim();
  } catch (e) {
    console.error("Falha ao chamar o Groq:", e.name, e.message);
    return resumoSimples(temas);
  } finally {
    clearTimeout(timer);
  }
}
