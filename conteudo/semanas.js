// conteudo do curso (so roda no servidor, texto bloqueado e gabarito nao vao pro navegador)
// bibliotecas
import "server-only";

export const semanas = [
  // modulo 1
  {
    numero: 1,
    modulo: 1,
    tipo: "capitulo",
    titulo: "Capítulo 1 — O que é uma rede e como os dados viajam",
    texto: `
**Rede** é um monte de aparelhos conectados que conseguem trocar informação: computadores, celulares, TVs, roteadores. A internet é só uma rede gigante, feita de milhões de redes menores ligadas entre si.

Quando você manda uma mensagem ou abre um site, a informação não vai "inteira de uma vez". Ela é quebrada em pedaços pequenos, e cada pedaço viaja separado até o destino, onde tudo é montado de novo. Cada pedaço desses se chama **pacote**.

### Pense numa carta pelo correio

Mandar um dado pela rede é parecido com mandar uma carta:

- Você escreve o conteúdo (a informação).
- Coloca num envelope e escreve o endereço (pra saber onde entregar).
- O correio decide o caminho até a cidade certa.
- O carteiro entrega na rua certa.

Na rede, isso acontece em **camadas**, cada uma cuidando de uma parte. Não precisa decorar os nomes agora; o importante é sacar que o trabalho é dividido em etapas. Existem dois "mapas" dessas etapas: o **OSI** (7 camadas, usado pra estudar) e o **TCP/IP** (4 camadas, o que a internet usa de verdade).

### As camadas, de cima pra baixo

| Etapa | Faz o quê | Exemplo do dia a dia |
| --- | --- | --- |
| Aplicação | O programa que você usa | o navegador, o WhatsApp, o e-mail |
| Transporte | Divide em pedaços e cuida da entrega | garantir que o arquivo chegue inteiro |
| Rede | Acha o caminho e endereça | o roteador escolhendo por onde ir |
| Enlace + Física | Entrega na rede local e no cabo/sinal | o switch e o cabo de rede |

### O atalho que resolve quase tudo

Cada etapa usa um tipo de "endereço" diferente. Guardar essa escadinha já te faz acertar muita coisa:

- **Física:** sem endereço, só o sinal (luz na fibra, eletricidade no cabo).
- **Enlace:** endereço **MAC** (o número de fábrica da placa de rede).
- **Rede:** endereço **IP**.
- **Transporte:** **porta** (pra saber qual programa recebe).

### 📌 Resumo do capítulo

- Rede é um conjunto de aparelhos que trocam informação; a internet é a maior delas.
- A informação viaja quebrada em **pacotes**, que são remontados no destino.
- O trabalho é dividido em **camadas**, como uma carta que ganha envelope, endereço e caminho.
- Dois modelos: **OSI** (7 camadas, didático) e **TCP/IP** (4 camadas, o real).
- Cada camada usa um endereço: física (nenhum), enlace (**MAC**), rede (**IP**), transporte (**porta**).
`,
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
        enunciado: "Na comparação com a carta, \"o correio decidindo o caminho até a cidade certa\" é qual camada?",
        alternativas: ["Aplicação", "Transporte", "Rede", "Física"],
        correta: 2,
        explicacao: "A camada de rede acha o caminho e endereça, igual ao roteador escolhendo por onde ir.",
      },
    ],
  },

  {
    numero: 2,
    modulo: 1,
    tipo: "capitulo",
    titulo: "Capítulo 2 — O caminho físico e a rede local",
    texto: `
Agora que você sabe que os dados viajam em pacotes, vamos ver **por onde** eles passam fisicamente e como os aparelhos se organizam dentro de uma casa ou empresa.

### Por onde o sinal viaja

Três meios principais:

- **Cabo de rede (par trançado):** os cabos azuis com conector RJ-45. Baratos e comuns, mas têm alcance limitado (até uns 100 metros) e sofrem interferência.
- **Fibra óptica:** usa **luz** dentro de um fio de vidro. Vai muito longe, carrega muito dado e **não sofre interferência** (porque não é elétrica). É o que o provedor usa nos troncos principais, o chamado **backbone**.
- **Wi-Fi (sem fio):** usa ondas de rádio. Prático, mas mais sujeito a interferência, parede e distância. Boa parte dos chamados de "internet lenta" é problema de Wi-Fi, não do link.

### A rede local e o switch

Dentro de uma casa ou empresa, os aparelhos formam uma **rede local**. Quem liga todos eles é o **switch**.

O switch é esperto: ele aprende quem está em cada porta e entrega o dado **só pra porta certa**, em vez de mandar pra todo mundo. Ele se guia pelo endereço **MAC** (o número de fábrica de cada placa de rede). Quando ainda não sabe onde está o destino, ele manda pra todas as portas (menos a de origem) pra descobrir — isso se chama *flood*.

### MAC e o quadro

Na rede local, o pedaço de dado ganha um nome especial: **quadro** (em inglês, *frame*). O quadro carrega o endereço MAC de origem e de destino, pra entrega dentro daquela rede.

Uma forma de lembrar a diferença que vem no próximo capítulo:

- **MAC** = nome de fábrica, fixo, só vale **dentro da rede local**.
- **IP** = endereço que pode mudar, serve pra **chegar de longe** (próximo capítulo).

### 📌 Resumo do capítulo

- O sinal viaja por **cabo**, **fibra** (luz, longe, sem interferência) ou **Wi-Fi** (rádio, prático mas instável).
- A **fibra** é usada nos troncos principais, o **backbone**.
- Os aparelhos de uma casa/empresa formam uma **rede local**, ligada pelo **switch**.
- O switch entrega pela porta certa usando o endereço **MAC**; quando não sabe, faz *flood*.
- Na rede local, o pedaço de dado se chama **quadro** e carrega os MACs de origem e destino.
`,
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
    texto: `
O **endereço IP** é o que identifica cada aparelho na rede, como um CEP. É por ele que os dados sabem pra onde ir. No formato IPv4, são quatro números de 0 a 255 separados por ponto, tipo \`192.168.0.10\`.

### Três coisas que andam sempre juntas

Quando um aparelho se conecta, ele precisa de três informações:

- **Endereço IP:** o CEP do aparelho.
- **Máscara de sub-rede:** diz qual parte do IP é a **rua** (a rede) e qual é o **número da casa** (o aparelho). Ex.: \`255.255.255.0\`.
- **Gateway padrão:** o endereço do **roteador**. É a porta de saída pra falar com o mundo fora da rede local (a internet).

**Guarde esta regra de ouro:** se o gateway estiver errado ou faltando, o aparelho ainda fala com a rede local (outros aparelhos da casa), mas **não acessa a internet**. Esse é um dos chamados mais comuns.

### Público x privado (o coração do provedor)

- **IP privado:** usado só dentro da casa ou empresa. Não aparece na internet. As faixas são \`10.x.x.x\`, \`172.16.x.x\` até \`172.31.x.x\`, e \`192.168.x.x\`. É o IP que o roteador dá pro celular, a TV, o PC.
- **IP público:** é o que **nós, o provedor**, entregamos. Vale na internet. Normalmente é um só por cliente, no roteador.
- **NAT:** é a "tradução" que o roteador faz pra vários aparelhos com IP privado saírem na internet usando aquele único IP público. O NAT existe porque **não há IP público suficiente** pra cada aparelho do mundo.

Pense numa empresa: ela tem um endereço na rua (IP público) e várias salas por dentro (IPs privados). Quem vem de fora enxerga só o endereço da rua; a recepção (o NAT) distribui pra sala certa.

### Um sinal que vale ouro: 169.254

Se um aparelho aparece com IP começando em \`169.254\`, decore: ele foi configurado pra pegar IP automático, mas **não conseguiu**. Na prática, está sem endereço válido e sem internet. Reiniciar o roteador costuma resolver. (Veremos o porquê no Capítulo 6, no DHCP.)

### 📌 Resumo do capítulo

- O **IP** é o CEP do aparelho; junto vêm a **máscara** (rua x casa) e o **gateway** (saída pra internet).
- Gateway errado = fala com a rede local, mas **sem internet**.
- **IP privado** fica dentro de casa (\`10.\`, \`172.16-31.\`, \`192.168.\`); **IP público** é o que o provedor dá.
- O **NAT** deixa vários aparelhos privados saírem por um único IP público.
- IP começando em **169.254** = o aparelho não conseguiu pegar endereço (falha no automático).
`,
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
        enunciado: "Pra que serve o NAT?",
        alternativas: [
          "Traduzir nome de site em IP",
          "Fazer vários aparelhos com IP privado saírem na internet por um único IP público",
          "Entregar IP automático",
          "Proteger contra vírus",
        ],
        correta: 1,
        explicacao: "O NAT é a recepção da empresa: um endereço na rua (público) pra várias salas (privados).",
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
Chegou a hora de ver como ficou o **Módulo 1** (Capítulos 1 a 3). São 10 perguntas sobre:

- como os dados viajam e as camadas;
- cabo, fibra, Wi-Fi, switch e MAC;
- IP, máscara, gateway, público x privado, NAT e o famoso 169.254.

Responda com calma, sem consultar. Pode voltar nos capítulos **antes** de começar, se quiser revisar.

- A nota mínima pra seguir pro Módulo 2 é **70%** (7 de 10).
- Você tem **2 tentativas**. Só conta como tentativa quando você envia com todas respondidas.
- No final você vê sua nota e um resumo dos assuntos que vale revisar (as respostas certas não aparecem).
`,
    perguntas: [
      {
        enunciado: "Qual frase descreve certo a diferença entre MAC e IP?",
        tema: "Diferença entre MAC e IP (Capítulo 2)",
        alternativas: [
          "MAC muda toda hora; IP é fixo de fábrica",
          "MAC é de fábrica e vale na rede local; IP pode mudar e serve pra chegar de longe",
          "Os dois são a mesma coisa com nomes diferentes",
          "MAC é usado na internet; IP só dentro de casa",
        ],
        correta: 1,
        explicacao: "MAC = nome de fábrica, vale na rede local. IP = endereço que muda e leva de longe.",
      },
      {
        enunciado: "O modelo OSI, usado pra estudar, tem quantas camadas?",
        tema: "Modelos OSI e TCP/IP (Capítulo 1)",
        alternativas: ["4", "5", "7", "9"],
        correta: 2,
        explicacao: "OSI tem 7 camadas; o TCP/IP, que a internet usa, tem 4.",
      },
      {
        enunciado: "Qual endereço a camada de transporte usa?",
        tema: "Endereço usado em cada camada (Capítulo 1)",
        alternativas: ["MAC", "IP", "Porta", "Nenhum"],
        correta: 2,
        explicacao: "Escadinha: física (nenhum), enlace (MAC), rede (IP), transporte (porta).",
      },
      {
        enunciado: "Os troncos principais do provedor (backbone) normalmente são de:",
        tema: "Fibra óptica e backbone (Capítulo 2)",
        alternativas: ["Cabo de par trançado", "Fibra óptica", "Wi-Fi", "Cabo coaxial de TV"],
        correta: 1,
        explicacao: "Fibra vai longe, carrega muito dado e não sofre interferência: ideal pro backbone.",
      },
      {
        enunciado: "Até mais ou menos que distância um cabo de rede (par trançado) funciona bem?",
        tema: "Cabo de rede e seus limites (Capítulo 2)",
        alternativas: ["10 metros", "100 metros", "1 quilômetro", "Sem limite"],
        correta: 1,
        explicacao: "O par trançado tem alcance limitado, até uns 100 metros.",
      },
      {
        enunciado: "O que a máscara de sub-rede (ex.: 255.255.255.0) informa?",
        tema: "Máscara de sub-rede (Capítulo 3)",
        alternativas: [
          "A velocidade do plano",
          "Qual parte do IP é a rede (rua) e qual é o aparelho (casa)",
          "O endereço do roteador",
          "A senha do Wi-Fi",
        ],
        correta: 1,
        explicacao: "A máscara separa a rua (rede) do número da casa (aparelho).",
      },
      {
        enunciado: "Na casa do cliente, o gateway padrão normalmente é o endereço do:",
        tema: "Gateway padrão (Capítulo 3)",
        alternativas: ["Switch", "Roteador", "Celular", "Servidor de DNS do Google"],
        correta: 1,
        explicacao: "O gateway é o roteador: a saída da rede local pra internet.",
      },
      {
        enunciado: "O IP 172.20.1.1 é:",
        tema: "Faixas de IP privado (Capítulo 3)",
        alternativas: ["Público", "Privado", "Erro de DHCP", "Inválido"],
        correta: 1,
        explicacao: "172.16 até 172.31 é faixa privada, e 172.20 está dentro dela.",
      },
      {
        enunciado: "Quem entrega o IP público que vale na internet?",
        tema: "IP público e o papel do provedor (Capítulo 3)",
        alternativas: ["O switch da casa", "O provedor (nós)", "O celular do cliente", "O fabricante da placa de rede"],
        correta: 1,
        explicacao: "O IP público é o que o provedor entrega, normalmente um por cliente, no roteador.",
      },
      {
        enunciado: "O notebook do cliente mostra IP 169.254.3.7. Qual é a primeira coisa a tentar?",
        tema: "IP 169.254 e falha no IP automático (Capítulo 3)",
        alternativas: [
          "Trocar o DNS",
          "Reiniciar o roteador pro aparelho pegar IP de novo",
          "Mudar a máscara pra /30",
          "Abrir chamado pro backbone",
        ],
        correta: 1,
        explicacao: "169.254 = não pegou IP automático. Reiniciar o roteador costuma resolver.",
      },
    ],
  },

  // modulo 2
  {
    numero: 5,
    modulo: 2,
    tipo: "capitulo",
    titulo: "Capítulo 4 — Sub-redes sem medo",
    texto: `
Este capítulo assusta no começo, mas é só uma continha. Vá com calma. **Sub-rede** é dividir uma rede grande em pedaços menores.

### A máscara e o \`/\`

A máscara diz o tamanho do pedaço. Existe uma forma curta de escrever, com uma barra e um número (chamada **CIDR**):

- \`/24\` = \`255.255.255.0\` (o mais comum em casa)
- \`/26\` = \`255.255.255.192\`
- \`/30\` = \`255.255.255.252\` (usado em ligações ponto a ponto)

### Os três papéis de cada bloco

Em qualquer sub-rede existem três tipos de endereço:

- O **primeiro** endereço é o da **rede** (o nome do bloco; ninguém usa como aparelho).
- O **último** é o de **broadcast** (serve pra falar com todos de uma vez).
- O que sobra **no meio** são os endereços que dão pra usar nos aparelhos (os **hosts**).

### Receita de bolo pra achar rede e broadcast

1. **Tamanho do bloco** = 256 menos o último número da máscara. Ex.: \`.192\` → 256 - 192 = **64**.
2. Os blocos vão de 64 em 64: **0, 64, 128, 192**.
3. Veja em qual bloco o IP cai. O **início do bloco é a rede**; o **último número antes do próximo bloco é o broadcast**.

### Exemplo resolvido: \`192.168.1.100/26\`

- Máscara \`/26\` = \`.192\`, então o bloco é de **64**.
- Blocos: 0–63, **64–127**, 128–191, 192–255.
- O \`.100\` cai no bloco **64–127**.
- **Rede** = \`192.168.1.64\`
- **Broadcast** = \`192.168.1.127\`
- **Aparelhos** podem usar de \`.65\` até \`.126\`.

Atalho pra conferir: o broadcast é sempre **um a menos** que o início do próximo bloco (128 - 1 = 127).

### 📌 Resumo do capítulo

- Sub-rede é dividir uma rede em pedaços; a **máscara** (ou o \`/\`) diz o tamanho.
- Em todo bloco: **primeiro** = rede, **último** = broadcast, **meio** = aparelhos.
- Receita: **tamanho do bloco = 256 - último número da máscara**, ache o bloco, pegue início e fim.
- O broadcast é **um a menos** que o começo do próximo bloco.
- Essa mesma conta resolve as questões de sub-rede do curso e da vida real.
`,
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
    texto: `
### Por que o IPv6 existe

O IPv4 (aquele de quatro números) tem cerca de 4 bilhões de endereços, e eles **acabaram**. Com tanto celular, TV e aparelho conectado, não sobrou IP pra todo mundo. O **IPv6** foi criado pra resolver: são tantos endereços que dá pra cada aparelho do mundo ter o seu próprio. Por isso o IPv6 **não precisa de NAT**.

Um endereço IPv6 é maior e usa letras e números, tipo \`2001:0db8:0000:0000:0000:ff00:0042:8329\`. Pra encurtar, há duas regras simples:

1. Apagar os zeros à esquerda de cada grupo.
2. Trocar uma sequência de grupos só de zero por \`::\` (isso só pode ser feito **uma vez**).

Assim o exemplo vira \`2001:db8::ff00:42:8329\`.

### Três tipos que dá pra reconhecer de cara

| Começa com | Tipo | Pra que serve |
| --- | --- | --- |
| \`fe80\` | Link-local | Só dentro da rede local, não sai pra internet |
| \`2000\` a \`3fff\` | Global | Público, funciona na internet |
| \`::1\` | Loopback | O aparelho falando consigo mesmo |

Macete: \`fe80\` é sempre local, e \`::1\` é o "falar consigo mesmo" (igual ao \`127.0.0.1\` do IPv4).

### O ping (ICMP): sua primeira ferramenta

O **ICMP** é o protocolo das mensagens de teste e erro da rede. A ferramenta mais famosa dele é o **ping**.

O ping funciona como um "olá, você está aí?". Você manda um ping pra um IP ou site e, se ele responde, você sabe que:

- existe caminho até lá, e
- dá pra medir quanto tempo a resposta demora (quanto menor, melhor).

No suporte, o ping é o primeiro teste: \`ping\` num IP conhecido mostra se a conexão está de pé. Se o ping por IP funciona mas por **nome** (ex.: um site) não, o problema é de **DNS** (veremos no próximo capítulo).

### 📌 Resumo do capítulo

- O **IPv4 acabou**; o **IPv6** tem endereço de sobra e **dispensa o NAT**.
- Pra encurtar IPv6: tira zero à esquerda e troca grupos de zero por \`::\` (uma vez só).
- Tipos: **\`fe80\`** = local, **\`2000–3fff\`** = global/público, **\`::1\`** = loopback.
- O **ICMP** é o protocolo de teste; o **ping** verifica se há conexão e mede o tempo.
- Ping por IP funciona, mas por nome não = problema de **DNS**.
`,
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
    texto: `
Aqui entram os serviços que a gente usa o tempo todo, muitos deles por trás dos chamados.

### TCP e UDP: dois jeitos de entregar

A camada de transporte entrega os dados de dois jeitos:

- **TCP = confiável.** Faz um acordo antes, confirma cada pedaço e reenvia o que se perder. É mais lento, mas garante que chega tudo e na ordem. Usado em site, e-mail e download.
- **UDP = rápido.** Não confirma nada, só manda. É leve e veloz, mas pode perder pedaços. Usado em **voz, vídeo ao vivo e jogos**.

Isso explica um chamado clássico: ligação de voz (como o **Native**) e chamada de vídeo usam **UDP**. Quando a conexão do cliente tem perda de pacotes, a voz fica picotada ou robotizada, **mesmo que os sites abram normal**.

### Porta: o ramal do programa

Num mesmo aparelho rodam vários programas. A **porta** é o número que diz qual deles vai receber o dado. O IP leva até a máquina; a porta leva até o programa certo.

| Porta | Serviço | Pra que é |
| --- | --- | --- |
| 22 | SSH | acesso remoto seguro |
| 53 | DNS | resolver nome em IP |
| 67 / 68 | DHCP | entregar IP automático |
| 80 | HTTP | sites (sem cadeado) |
| 443 | HTTPS | sites com cadeado (seguro) |
| 25 / 110 / 143 | SMTP / POP3 / IMAP | enviar / baixar / ler e-mail |

### DNS: a lista telefônica da internet

Ninguém decora o IP dos sites; a gente digita o nome (\`google.com\`). O **DNS** é quem **traduz o nome no IP**. Sem ele, você até alcança o site pelo número, mas não pelo nome.

- **Como reconhecer no chamado:** o cliente diz que "nenhum site abre", mas abre quando você testa por IP. Abre por número e não por nome = **DNS**.

### DHCP: o porteiro que entrega endereços

Em vez de configurar IP na mão em cada aparelho, o **DHCP entrega IP automaticamente** (com máscara, gateway e DNS juntos). É ele que faz o celular pegar IP sozinho ao entrar no Wi-Fi.

- **Como reconhecer no chamado:** o aparelho aparece com IP **\`169.254\`** (aquele do Capítulo 3). Significa que ele pediu IP e **ninguém respondeu**. Reiniciar o roteador costuma resolver.

### 📌 Resumo do capítulo

- **TCP** é confiável (confirma tudo); **UDP** é rápido (voz, vídeo, jogos).
- Voz/vídeo picotado com sites normais = perda de pacotes afetando o **UDP**.
- A **porta** diz qual programa recebe; decore as principais (80, 443, 53, 67/68).
- **DNS** = traduz nome em IP. Abre por IP mas não por nome = DNS.
- **DHCP** = entrega IP automático. IP \`169.254\` = o DHCP falhou.
`,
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
    texto: `
Este capítulo junta tudo: como uma rede pequena é organizada, como protegê-la e, principalmente, como achar defeito, que é o nosso dia a dia.

### Switch x roteador

- **Switch (trabalha com MAC):** liga os aparelhos **dentro da mesma rede local**.
- **Roteador (trabalha com IP):** liga **redes diferentes** e com a internet. Costuma ser o **gateway**.

Na casa do cliente, o aparelho do provedor junta tudo num caixote só: roteador, switch e Wi-Fi.

### Segurança básica

Algumas ideias simples que protegem muito:

- **Senha forte:** nada de \`123456\` ou \`senha\`. Senhas comuns são as primeiras que um atacante tenta.
- **Firewall:** filtra o que entra e sai da rede, bloqueando tráfego indesejado.
- **Manter atualizado:** aparelho sem atualização é porta aberta pra vírus e invasão.
- **Acesso remoto seguro:** usar **SSH** (criptografado) no lugar do Telnet (que manda tudo aberto).

### As ferramentas de diagnóstico

Esses comandos rodam no Prompt de Comando do Windows:

| Comando | Pra que serve |
| --- | --- |
| \`ping <ip ou site>\` | Testa se há conexão e mede o tempo de resposta |
| \`ipconfig\` | Mostra o IP, máscara e gateway do próprio aparelho |
| \`nslookup <site>\` | Testa se o DNS está resolvendo o nome |
| \`tracert <site>\` | Mostra o caminho até o destino e onde trava |

### Roteiro mental pra um chamado de "sem internet"

1. **Veja o IP do cliente** (\`ipconfig\`). Se começa com \`169.254\`, é **DHCP**: reinicie o roteador.
2. **Faça \`ping\` num IP** conhecido. Se responde, a conexão física está de pé.
3. **Faça \`ping\` num nome de site.** Se o IP respondia mas o nome não, é **DNS**.
4. **Se nada responde**, o problema está antes: cabo, sinal, roteador ou o link do próprio provedor.

### Sinais que já entregam a causa

- IP \`169.254\` → falha de DHCP (não pegou endereço).
- Abre por IP mas não por nome → **DNS**.
- Fala com a rede local mas não com a internet → **gateway** errado.
- Voz/vídeo picotado com sites normais → **perda de pacotes** (afeta o UDP).

### 📌 Resumo do capítulo

- **Switch** liga a rede local (MAC); **roteador** liga redes e é o gateway (IP).
- Segurança básica: **senha forte, firewall, atualização e SSH** no lugar do Telnet.
- Ferramentas: **ping, ipconfig, nslookup, tracert**.
- Roteiro: olhe o IP → ping por IP → ping por nome → se nada, é antes (físico/link).
- Decore os sinais: \`169.254\` = DHCP; por IP e não por nome = DNS; sem internet só = gateway.
`,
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
Prova final do curso: **12 perguntas** cobrindo os 7 capítulos.

- Você só pode fazer **uma vez**. Depois de enviar, não dá pra refazer.
- Todas as perguntas são obrigatórias.
- No final você vê sua nota e um resumo dos assuntos que vale revisar (as respostas certas não aparecem).
`,
    // as 12 questoes da provinha da apostila
    perguntas: [
      {
        enunciado: "Quando você abre um site, a informação viaja:",
        tema: "Pacotes: como os dados viajam (Capítulo 1)",
        alternativas: ["Inteira, de uma vez só", "Quebrada em pedaços chamados pacotes", "Sempre por Wi-Fi", "Sem endereço nenhum"],
        correta: 1,
        explicacao: "A informação viaja quebrada em pacotes, remontados no destino.",
      },
      {
        enunciado: "O switch entrega os dados na porta certa usando qual endereço?",
        tema: "Switch e endereço MAC (Capítulo 2)",
        alternativas: ["IP", "Porta", "MAC", "Gateway"],
        correta: 2,
        explicacao: "O switch entrega pela porta certa usando o MAC.",
      },
      {
        enunciado: "Uma vantagem da fibra óptica é:",
        tema: "Fibra óptica (Capítulo 2)",
        alternativas: [
          "Ser a mais barata de todas",
          "Não conduzir eletricidade e não sofrer interferência",
          "Funcionar só em distâncias curtas",
          "Depender de ondas de rádio",
        ],
        correta: 1,
        explicacao: "A fibra é de vidro: não conduz eletricidade e não sofre interferência.",
      },
      {
        enunciado: "Se o gateway padrão estiver errado, o aparelho:",
        tema: "Gateway padrão (Capítulo 3)",
        alternativas: [
          "Não liga",
          "Fala com a rede local, mas não acessa a internet",
          "Acessa a internet, mas não a rede local",
          "Funciona normalmente",
        ],
        correta: 1,
        explicacao: "O gateway só é usado pra sair da rede local; sem ele, a internet cai e o local continua.",
      },
      {
        enunciado: "Qual destes é um IP privado?",
        tema: "IP privado x público (Capítulo 3)",
        alternativas: ["200.150.10.1", "8.8.8.8", "192.168.0.10", "169.254.1.1"],
        correta: 2,
        explicacao: "192.168.x.x é faixa privada. 169.254 é erro de DHCP; os outros são públicos.",
      },
      {
        enunciado: "Para que serve o NAT?",
        tema: "NAT (Capítulo 3)",
        alternativas: [
          "Traduzir nome de site em IP",
          "Fazer vários aparelhos privados saírem na internet por um IP público",
          "Entregar IP automático",
          "Proteger contra vírus",
        ],
        correta: 1,
        explicacao: "NAT faz vários IPs privados saírem por um único IP público.",
      },
      {
        enunciado: "Um aparelho com IP começando em 169.254 indica que:",
        tema: "IP 169.254 e DHCP (Capítulos 3 e 6)",
        alternativas: ["Está tudo certo", "Ele não conseguiu pegar IP do DHCP", "O cabo é de fibra", "A senha está fraca"],
        correta: 1,
        explicacao: "169.254 aparece quando o aparelho não conseguiu pegar IP do DHCP.",
      },
      {
        enunciado: "Na rede 192.168.1.0/26 (bloco de 64), qual é o endereço de broadcast do primeiro bloco?",
        tema: "Sub-redes: rede e broadcast (Capítulo 4)",
        alternativas: ["192.168.1.0", "192.168.1.63", "192.168.1.64", "192.168.1.255"],
        correta: 1,
        explicacao: "Bloco 0–63: rede .0, broadcast .63 (um a menos que o próximo bloco).",
      },
      {
        enunciado: "O endereço IPv6 ::1 é do tipo:",
        tema: "Tipos de endereço IPv6 (Capítulo 5)",
        alternativas: ["Global", "Link-local", "Loopback", "Broadcast"],
        correta: 2,
        explicacao: "::1 é o loopback do IPv6 (igual ao 127.0.0.1).",
      },
      {
        enunciado: "Uma ligação de voz pela internet (VoIP) usa principalmente:",
        tema: "TCP x UDP (Capítulo 6)",
        alternativas: ["TCP, porque é confiável", "UDP, porque é rápido", "HTTP", "DNS"],
        correta: 1,
        explicacao: "Voz usa UDP, que é rápido; perder um pedaço é melhor que travar.",
      },
      {
        enunciado: "O cliente diz que nenhum site abre, mas funciona quando você testa por IP. O problema provável é:",
        tema: "DNS (Capítulo 6)",
        alternativas: ["DHCP", "DNS", "Gateway", "Cabo rompido"],
        correta: 1,
        explicacao: "Abre por IP mas não por nome = DNS não está traduzindo.",
      },
      {
        enunciado: "Qual comando mostra o IP, a máscara e o gateway do próprio computador (Windows)?",
        tema: "Ferramentas de diagnóstico (Capítulo 7)",
        alternativas: ["ping", "nslookup", "ipconfig", "tracert"],
        correta: 2,
        explicacao: "ipconfig mostra IP, máscara e gateway do próprio aparelho.",
      },
    ],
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
