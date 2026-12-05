// conteudo do curso (so roda no servidor, texto bloqueado e gabarito nao vao pro navegador)
// bibliotecas
import "server-only";
import { texto as textoCap1 } from "@/conteudo/capitulos/cap1";
import { texto as textoCap2 } from "@/conteudo/capitulos/cap2";
import { texto as textoCap3 } from "@/conteudo/capitulos/cap3";
import { texto as textoCap4 } from "@/conteudo/capitulos/cap4";
import { texto as textoCap5 } from "@/conteudo/capitulos/cap5";
import { texto as textoCap6 } from "@/conteudo/capitulos/cap6";
import { texto as textoCap7 } from "@/conteudo/capitulos/cap7";
import { perguntasCheckpoint, perguntasFinal } from "@/conteudo/provas";

export const semanas = [
  // modulo 1
  {
    numero: 1,
    modulo: 1,
    tipo: "capitulo",
    titulo: "Capítulo 1 — O que é uma rede e como os dados viajam",
    texto: textoCap1, // texto em conteudo/capitulos/cap1.js
    perguntas: [
      {
        enunciado: "Quando você manda uma mensagem pelo WhatsApp, como a informação viaja?",
        alternativas: ["Inteira, de uma vez só", "Quebrada em pedaços chamados pacotes", "Sempre por fibra óptica", "Sem endereço nenhum"],
        correta: 1,
        explicacao: "A informação é quebrada em pacotes, que viajam separados e são remontados no destino.",
      },
      {
        enunciado: "Qual dos dois modelos de camadas é o que a internet usa de verdade?",
        alternativas: ["OSI", "TCP/IP", "MAC", "CIDR"],
        correta: 1,
        explicacao: "O TCP/IP (4 camadas) é o real. O OSI (7 camadas) é usado pra estudar.",
      },
      {
        enunciado: "Qual endereço é usado na camada de enlace?",
        alternativas: ["IP", "Porta", "MAC", "Nenhum"],
        correta: 2,
        explicacao: "Enlace usa o MAC, o número de fábrica da placa de rede.",
      },
      {
        enunciado: "Pra que serve a porta, na camada de transporte?",
        alternativas: [
          "Achar o caminho até a cidade de destino",
          "Saber qual programa vai receber o dado",
          "Identificar a placa de rede",
          "Medir a velocidade da internet",
        ],
        correta: 1,
        explicacao: "O IP leva até a máquina; a porta diz qual programa dentro dela recebe o dado.",
      },
      {
        enunciado: "O cliente tem plano de 100 Mbps e diz que o download \"só\" chega a 12 MB/s. Isso é:",
        alternativas: [
          "Um problema grave no link",
          "Praticamente o máximo do plano, porque 100 Mbps ÷ 8 = 12,5 MB/s",
          "Culpa do DNS",
          "Metade do que ele deveria ter",
        ],
        correta: 1,
        explicacao: "Plano em bits (Mbps), download em bytes (MB/s): divida por 8.",
      },
    ],
  },

  {
    numero: 2,
    modulo: 1,
    tipo: "capitulo",
    titulo: "Capítulo 2 — O caminho físico e a rede local",
    texto: textoCap2, // texto em conteudo/capitulos/cap2.js
    perguntas: [
      {
        enunciado: "Qual meio usa luz e não sofre interferência elétrica?",
        alternativas: ["Cabo de rede (par trançado)", "Wi-Fi", "Fibra óptica", "Cabo de telefone"],
        correta: 2,
        explicacao: "A fibra usa luz num fio de vidro: não é elétrica, então não sofre interferência.",
      },
      {
        enunciado: "O cliente diz que a internet é ótima na sala, mas fica lenta no quarto do fundo, longe do roteador. A causa mais provável é:",
        alternativas: ["Problema no backbone", "Wi-Fi sofrendo com parede e distância", "DNS fora do ar", "MAC duplicado"],
        correta: 1,
        explicacao: "Wi-Fi é rádio: parede e distância derrubam o sinal. Boa parte do \"lento\" é Wi-Fi, não o link.",
      },
      {
        enunciado: "O switch decide pra qual porta mandar o dado usando qual endereço?",
        alternativas: ["IP", "MAC", "Porta", "Gateway"],
        correta: 1,
        explicacao: "O switch aprende o MAC de quem está em cada porta e entrega só pra porta certa.",
      },
      {
        enunciado: "Quando o switch ainda não sabe em qual porta está o destino, ele:",
        alternativas: [
          "Descarta o dado",
          "Manda pra todas as portas, menos a de origem (flood)",
          "Devolve pra quem mandou",
          "Pergunta pro DNS",
        ],
        correta: 1,
        explicacao: "Isso é o flood: ele espalha pra descobrir, e depois aprende onde o destino está.",
      },
      {
        enunciado: "Na rede local, o pedaço de dado com MAC de origem e destino se chama:",
        alternativas: ["Pacote", "Quadro (frame)", "Porta", "Backbone"],
        correta: 1,
        explicacao: "Na rede local ele se chama quadro (frame) e carrega os MACs de origem e destino.",
      },
    ],
  },

  {
    numero: 3,
    modulo: 1,
    tipo: "capitulo",
    titulo: "Capítulo 3 — Endereço IP: o \"CEP\" dos aparelhos",
    texto: textoCap3, // texto em conteudo/capitulos/cap3.js
    perguntas: [
      {
        enunciado: "Além do IP e da máscara, qual é a terceira informação que todo aparelho precisa pra sair na internet?",
        alternativas: ["O MAC do roteador", "O gateway padrão", "A porta 80", "A senha do Wi-Fi"],
        correta: 1,
        explicacao: "O gateway padrão é o endereço do roteador, a porta de saída pra fora da rede local.",
      },
      {
        enunciado: "O cliente consegue imprimir na impressora da casa, mas não abre nenhum site. Qual é a suspeita mais forte?",
        alternativas: ["Gateway errado ou faltando", "Cabo de fibra rompido no backbone", "MAC da impressora errado", "Falta de IPv6"],
        correta: 0,
        explicacao: "Regra de ouro: gateway errado = fala com a rede local (a impressora), mas sem internet.",
      },
      {
        enunciado: "Qual destes é um IP privado?",
        alternativas: ["200.150.10.1", "8.8.8.8", "10.0.0.5", "177.10.20.30"],
        correta: 2,
        explicacao: "10.x.x.x é faixa privada. Os outros são IPs públicos.",
      },
      {
        enunciado: "O IP na WAN do roteador do cliente é 100.80.12.5. O que isso quer dizer?",
        alternativas: [
          "Ele tem um IP público só dele",
          "Ele está atrás de CGNAT, dividindo IP público com outros clientes",
          "O roteador não pegou IP",
          "É um IP da rede local da casa",
        ],
        correta: 1,
        explicacao: "100.64 até 100.127 é a faixa do CGNAT. Pra acesso de fora (câmeras, servidor), ele precisaria de IP público.",
      },
      {
        enunciado: "O celular do cliente aparece com IP 169.254.12.40. Isso significa que:",
        alternativas: [
          "Está tudo certo, é um IP público",
          "Ele não conseguiu pegar IP automático",
          "Ele está ligado por fibra",
          "O DNS está lento",
        ],
        correta: 1,
        explicacao: "169.254 = pediu IP automático e não conseguiu. Reiniciar o roteador costuma resolver.",
      },
    ],
  },

  {
    numero: 4,
    modulo: 1,
    tipo: "checkpoint",
    titulo: "Checkpoint do Módulo 1",
    texto: `
Chegou a hora de ver como ficou o **Módulo 1** (Capítulos 1 a 3). São **20 perguntas** sobre:

- como os dados viajam, camadas, encapsulamento, banda x latência e bits x bytes;
- fibra e ONU, cabo e porta, Wi-Fi 2,4 x 5 GHz, switch, MAC e ARP;
- IP, máscara, gateway, público x privado, NAT, CGNAT e o famoso 169.254.

Responda com calma, sem consultar. Pode voltar nos capítulos **antes** de começar, se quiser revisar.

- A nota mínima pra seguir pro Módulo 2 é **70%** (14 de 20).
- Você tem **2 tentativas**. Só conta como tentativa quando você envia com todas respondidas.
- No final você vê sua nota e um resumo dos assuntos que vale revisar (as respostas certas não aparecem).
`,
    perguntas: perguntasCheckpoint, // perguntas em conteudo/provas.js
  },

  // modulo 2
  {
    numero: 5,
    modulo: 2,
    tipo: "capitulo",
    titulo: "Capítulo 4 — Sub-redes sem medo",
    texto: textoCap4, // texto em conteudo/capitulos/cap4.js
    perguntas: [
      {
        enunciado: "A máscara /24 é a mesma coisa que:",
        alternativas: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.252"],
        correta: 2,
        explicacao: "/24 = 255.255.255.0, a máscara mais comum em casa.",
      },
      {
        enunciado: "Com a máscara 255.255.255.192, qual é o tamanho de cada bloco?",
        alternativas: ["32", "64", "128", "192"],
        correta: 1,
        explicacao: "256 - 192 = 64.",
      },
      {
        enunciado: "Qual é o endereço de rede de 192.168.1.100/26?",
        alternativas: ["192.168.1.0", "192.168.1.64", "192.168.1.100", "192.168.1.127"],
        correta: 1,
        explicacao: "Blocos de 64: o .100 cai em 64–127, e o início do bloco (.64) é a rede.",
      },
      {
        enunciado: "Qual é o broadcast de 192.168.1.130/26?",
        alternativas: ["192.168.1.127", "192.168.1.128", "192.168.1.191", "192.168.1.255"],
        correta: 2,
        explicacao: "O .130 cai no bloco 128–191. Broadcast = um a menos que o próximo bloco (192 - 1 = 191).",
      },
      {
        enunciado: "A máscara /30 (255.255.255.252) forma blocos de quantos endereços?",
        alternativas: ["2", "4", "30", "252"],
        correta: 1,
        explicacao: "256 - 252 = 4: rede, 2 aparelhos e broadcast. Por isso serve pra ligação ponto a ponto.",
      },
    ],
  },

  {
    numero: 6,
    modulo: 2,
    tipo: "capitulo",
    titulo: "Capítulo 5 — IPv6 e o ping (ICMP)",
    texto: textoCap5, // texto em conteudo/capitulos/cap5.js
    perguntas: [
      {
        enunciado: "Por que o IPv6 foi criado?",
        alternativas: [
          "Porque o IPv4 era lento",
          "Porque os endereços IPv4 acabaram",
          "Pra substituir o Wi-Fi",
          "Pra deixar o DNS mais rápido",
        ],
        correta: 1,
        explicacao: "O IPv4 tem cerca de 4 bilhões de endereços e eles acabaram. O IPv6 tem de sobra.",
      },
      {
        enunciado: "Qual é a forma curta correta de 2001:0db8:0000:0000:0000:0000:0000:0001?",
        alternativas: ["2001:db8::1", "2001::db8::1", "21:db8::1", "2001:db8:1"],
        correta: 0,
        explicacao: "Tira os zeros à esquerda (0db8 → db8) e troca os grupos de zero por :: uma vez só.",
      },
      {
        enunciado: "Um endereço IPv6 que começa com fe80 é do tipo:",
        alternativas: ["Global (público)", "Link-local (só na rede local)", "Loopback", "Broadcast"],
        correta: 1,
        explicacao: "fe80 é sempre link-local: não sai pra internet.",
      },
      {
        enunciado: "O ping usa qual protocolo?",
        alternativas: ["DNS", "DHCP", "ICMP", "HTTP"],
        correta: 2,
        explicacao: "O ICMP é o protocolo das mensagens de teste e erro; o ping é a ferramenta dele.",
      },
      {
        enunciado: "O ping pra 8.8.8.8 responde, mas o ping pra google.com falha. O problema provável é:",
        alternativas: ["Cabo rompido", "DNS", "Wi-Fi fraco", "Falta de IPv6"],
        correta: 1,
        explicacao: "Se chega pelo número mas não pelo nome, quem não está traduzindo nome em IP é o DNS.",
      },
    ],
  },

  {
    numero: 7,
    modulo: 2,
    tipo: "capitulo",
    titulo: "Capítulo 6 — Os serviços do dia a dia",
    texto: textoCap6, // texto em conteudo/capitulos/cap6.js
    perguntas: [
      {
        enunciado: "Uma ligação de voz pela internet (como o Native) usa principalmente:",
        alternativas: ["TCP, porque é confiável", "UDP, porque é rápido", "HTTP", "SMTP"],
        correta: 1,
        explicacao: "Voz e vídeo ao vivo usam UDP: perder um pedaço é melhor que travar a conversa.",
      },
      {
        enunciado: "O cliente reclama que a ligação fica picotada e robotizada, mas os sites abrem normal. A causa provável é:",
        alternativas: ["DNS fora do ar", "Perda de pacotes afetando o UDP", "Gateway errado", "IP 169.254"],
        correta: 1,
        explicacao: "Site usa TCP e reenvia o que se perde; voz usa UDP e não reenvia, então picota.",
      },
      {
        enunciado: "Sites com cadeado (HTTPS) usam qual porta?",
        alternativas: ["22", "53", "80", "443"],
        correta: 3,
        explicacao: "HTTPS = 443. HTTP sem cadeado = 80.",
      },
      {
        enunciado: "O que o DNS faz?",
        alternativas: [
          "Entrega IP automático",
          "Traduz o nome do site no IP",
          "Criptografa a conexão",
          "Mede o tempo de resposta",
        ],
        correta: 1,
        explicacao: "DNS é a lista telefônica: você dá o nome, ele devolve o número (IP).",
      },
      {
        enunciado: "O que o DHCP entrega pro aparelho, automaticamente?",
        alternativas: [
          "Só a senha do Wi-Fi",
          "IP, máscara, gateway e DNS",
          "O endereço MAC",
          "A velocidade do plano",
        ],
        correta: 1,
        explicacao: "O DHCP é o porteiro: entrega IP com máscara, gateway e DNS juntos.",
      },
    ],
  },

  {
    numero: 8,
    modulo: 2,
    tipo: "capitulo",
    titulo: "Capítulo 7 — Montando, protegendo e achando defeito",
    texto: textoCap7, // texto em conteudo/capitulos/cap7.js
    perguntas: [
      {
        enunciado: "Qual aparelho liga redes diferentes entre si e com a internet?",
        alternativas: ["Switch", "Roteador", "Cabo de rede", "Placa de rede"],
        correta: 1,
        explicacao: "O roteador trabalha com IP e liga redes diferentes; o switch fica dentro da rede local.",
      },
      {
        enunciado: "Qual comando mostra o IP, a máscara e o gateway do próprio computador (Windows)?",
        alternativas: ["ping", "nslookup", "ipconfig", "tracert"],
        correta: 2,
        explicacao: "ipconfig mostra a configuração de rede do próprio aparelho.",
      },
      {
        enunciado: "Qual comando mostra o caminho até o destino e em que ponto ele trava?",
        alternativas: ["ping", "ipconfig", "nslookup", "tracert"],
        correta: 3,
        explicacao: "tracert lista cada salto até o destino e mostra onde parou de responder.",
      },
      {
        enunciado: "Pra acessar um equipamento remotamente com segurança, o certo é usar:",
        alternativas: ["Telnet", "SSH", "HTTP", "FTP sem senha"],
        correta: 1,
        explicacao: "SSH é criptografado; o Telnet manda tudo aberto, inclusive a senha.",
      },
      {
        enunciado: "No roteiro de \"sem internet\", o IP do cliente é normal, mas nem o ping por IP responde. Onde está o problema?",
        alternativas: [
          "No DNS",
          "Antes: cabo, sinal, roteador ou link do provedor",
          "No navegador do cliente",
          "Na porta 443",
        ],
        correta: 1,
        explicacao: "Se nem por IP responde, não é DNS: o problema está antes, no físico ou no link.",
      },
    ],
  },

  // prova final
  {
    numero: 9,
    modulo: 3,
    tipo: "final",
    titulo: "Prova final",
    texto: `
Prova final do curso: **30 perguntas** cobrindo os 7 capítulos.

- Você só pode fazer **uma vez**. Depois de enviar, não dá pra refazer.
- Todas as perguntas são obrigatórias.
- No final você vê sua nota e um resumo dos assuntos que vale revisar (as respostas certas não aparecem).
`,
    perguntas: perguntasFinal, // perguntas em conteudo/provas.js
  },
];

// regras de cada tipo de atividade (limite null = sem limite)
export const REGRAS = {
  capitulo: { limiteTentativas: null, mostraGabarito: true, resumoIA: false },
  checkpoint: { limiteTentativas: 2, mostraGabarito: false, resumoIA: true },
  final: { limiteTentativas: 1, mostraGabarito: false, resumoIA: true },
};

// embaralha as alternativas (ordem fixa, igual pra todo mundo)
function embaralharAlternativas(pergunta, semente) {
  // posicoes originais: [0, 1, 2, 3]
  const ordem = [];
  for (let i = 0; i < pergunta.alternativas.length; i++) {
    ordem.push(i);
  }

  // fisher-Yates com um gerador simples de numero "aleatorio" fixo
  let x = semente;
  for (let i = ordem.length - 1; i > 0; i--) {
    x = (x * 1103515245 + 12345) % 2147483648;
    const j = Math.floor(x / 65536) % (i + 1); // usa os bits "de cima", que variam mais
    const troca = ordem[i];
    ordem[i] = ordem[j];
    ordem[j] = troca;
  }

  // monta a lista nova e descobre onde a certa foi parar
  const novas = [];
  let novaCorreta = 0;
  for (let k = 0; k < ordem.length; k++) {
    novas.push(pergunta.alternativas[ordem[k]]);
    if (ordem[k] === pergunta.correta) {
      novaCorreta = k;
    }
  }
  pergunta.alternativas = novas;
  pergunta.correta = novaCorreta;
}

// aplica em todas as perguntas, uma vez, quando o servidor sobe
for (const semana of semanas) {
  for (let i = 0; i < semana.perguntas.length; i++) {
    embaralharAlternativas(semana.perguntas[i], semana.numero * 100 + i + 7);
  }
}

// busca uma semana pelo numero (ou undefined se nao existir)
export function buscarSemana(numero) {
  for (const semana of semanas) {
    if (semana.numero === numero) {
      return semana;
    }
  }
  return undefined;
}

// versao das perguntas que pode ir pro navegador: SEM gabarito e SEM explicacao
export function perguntasSemGabarito(semana) {
  const lista = [];
  for (const pergunta of semana.perguntas) {
    lista.push({ enunciado: pergunta.enunciado, alternativas: pergunta.alternativas });
  }
  return lista;
}
