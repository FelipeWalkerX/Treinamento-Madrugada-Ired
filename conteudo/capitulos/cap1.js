// capitulo 1 (semana 1): o que e uma rede e como os dados viajam
// bibliotecas
import "server-only";

export const texto = `
**Rede** é um monte de aparelhos conectados que conseguem trocar informação: computadores, celulares, TVs, roteadores, câmeras. A internet é só uma rede gigante, feita de milhões de redes menores ligadas entre si. Quando o cliente liga pra gente dizendo "estou sem internet", na verdade alguma parte desse caminho entre a rede dele e o resto do mundo quebrou. O curso inteiro é sobre aprender a achar qual parte.

### Tipos de rede: LAN e WAN

- **LAN (rede local):** a rede de dentro de uma casa ou empresa. O celular, a TV e o notebook do cliente ligados no mesmo roteador formam uma LAN.
- **WAN (rede de longa distância):** a rede que liga lugares distantes. A estrutura do provedor, que leva o sinal da casa do cliente até a internet, é uma WAN.
- **Internet:** a junção de todas essas redes do mundo.

Um jeito fácil de lembrar: a LAN é **da porta pra dentro** da casa do cliente; da porta pra fora é a parte do provedor.

### Cliente e servidor

Quase toda conversa na rede tem dois lados:

- **Cliente:** quem pede. O celular abrindo o YouTube, o PC acessando um site.
- **Servidor:** quem responde. O computador do YouTube que guarda os vídeos e manda pro celular.

O mesmo aparelho pode ser cliente numa hora e servidor em outra. Uma câmera de segurança, por exemplo, é servidor quando o cliente quer ver as imagens pelo celular, de fora de casa.

### Os dados viajam em pacotes

Quando você manda uma mensagem ou abre um site, a informação não vai "inteira de uma vez". Ela é quebrada em pedaços pequenos, e cada pedaço viaja separado até o destino, onde tudo é montado de novo. Cada pedaço desses se chama **pacote**.

Isso tem duas vantagens: se um pedaço se perder, só ele precisa ser reenviado, e vários aparelhos conseguem dividir o mesmo cabo ao mesmo tempo, intercalando os pedaços.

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

### Envelope dentro de envelope (encapsulamento)

Na hora de enviar, cada camada coloca o dado dentro de um "envelope" seu, com as informações que ela precisa. No destino, os envelopes são abertos na ordem contrária. Esse processo tem nome: **encapsulamento**. E o pedaço ganha um nome diferente em cada camada:

| Camada | Nome do pedaço | O que ela acrescenta |
| --- | --- | --- |
| Transporte | segmento | a porta (qual programa recebe) |
| Rede | pacote | o endereço IP de origem e destino |
| Enlace | quadro | o endereço MAC de origem e destino |
| Física | bits | vira sinal: luz, eletricidade ou rádio |

### Protocolo: as regras da conversa

**Protocolo** é um conjunto de regras que os dois lados combinam pra se entender, como um idioma. Cada camada tem os seus: HTTP (sites), TCP e UDP (transporte), IP (rede), Ethernet e Wi-Fi (enlace). Se os dois lados não "falam" o mesmo protocolo, não tem conversa.

### O atalho que resolve quase tudo

Cada etapa usa um tipo de "endereço" diferente. Guardar essa escadinha já te faz acertar muita coisa:

- **Física:** sem endereço, só o sinal (luz na fibra, eletricidade no cabo).
- **Enlace:** endereço **MAC** (o número de fábrica da placa de rede).
- **Rede:** endereço **IP**.
- **Transporte:** **porta** (pra saber qual programa recebe).

### Velocidade x atraso: duas coisas diferentes

Dois números aparecem em todo chamado e muita gente confunde:

- **Largura de banda (velocidade):** quanto dado passa por segundo, medido em **Mbps** (megabits por segundo). É o "plano de 500 mega" do cliente.
- **Latência (atraso):** quanto tempo um pacote demora pra ir e voltar, medido em **ms** (milissegundos). É o "ping" que o pessoal dos jogos reclama.

Pense numa estrada: a largura de banda é **quantas faixas** ela tem; a latência é **quanto tempo** leva pra ir de uma ponta à outra. Uma estrada pode ser larguíssima e longa ao mesmo tempo. Por isso um cliente pode ter 500 mega e ainda reclamar de "lag" no jogo: o problema dele é latência, não velocidade.

### Bits e bytes: o chamado do "contratei 500 e só baixa a 60"

- **bit** (b, minúsculo) é a menor unidade. A velocidade da internet é medida em **bits**: Mbps.
- **byte** (B, maiúsculo) são **8 bits**. Downloads, arquivos e o Steam mostram em **bytes**: MB/s.

Pra converter, divida por 8:

| Plano (Mbps) | Download máximo aproximado (MB/s) |
| --- | --- |
| 100 Mbps | ~12,5 MB/s |
| 300 Mbps | ~37,5 MB/s |
| 500 Mbps | ~62,5 MB/s |
| 1 Gbps (1000 Mbps) | ~125 MB/s |

Então o cliente de 500 mega baixando a 60 MB/s está, na verdade, recebendo quase o plano todo.

### Na prática no SAC

- "Minha internet não presta, baixa a 11 MB/s." Se o plano é de 100 mega, isso é praticamente o máximo (100 ÷ 8 = 12,5). Explique a diferença entre bit e byte com calma.
- "O jogo está travando, mas o vídeo roda liso." Vídeo precisa de **banda**; jogo precisa de **latência baixa**. O sintoma aponta pra atraso ou perda de pacotes, não pra velocidade.

### 📌 Resumo do capítulo

- Rede é um conjunto de aparelhos que trocam informação; **LAN** é a rede da casa, **WAN** liga lugares distantes, e a internet junta todas.
- **Cliente** pede, **servidor** responde.
- A informação viaja quebrada em **pacotes**, que são remontados no destino.
- O trabalho é dividido em **camadas**: dois modelos, **OSI** (7, didático) e **TCP/IP** (4, o real). Cada camada coloca seu envelope (**encapsulamento**).
- Cada camada usa um endereço: física (nenhum), enlace (**MAC**), rede (**IP**), transporte (**porta**).
- **Banda** (Mbps) é velocidade; **latência** (ms) é atraso. Plano em **bits**, download em **bytes**: divida por 8.
`;
