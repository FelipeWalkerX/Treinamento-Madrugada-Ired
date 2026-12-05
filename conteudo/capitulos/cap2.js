// capitulo 2 (semana 2): o caminho fisico e a rede local
// bibliotecas
import "server-only";

export const texto = `
Agora que você sabe que os dados viajam em pacotes, vamos ver **por onde** eles passam fisicamente e como os aparelhos se organizam dentro de uma casa ou empresa. Boa parte dos chamados se resolve aqui, na camada física: cabo, fibra, sinal.

### Por onde o sinal viaja

Três meios principais:

- **Cabo de rede (par trançado):** os cabos com conector RJ-45. Baratos e comuns, mas têm alcance limitado (até uns 100 metros) e sofrem interferência.
- **Fibra óptica:** usa **luz** dentro de um fio de vidro. Vai muito longe, carrega muito dado e **não sofre interferência** (porque não é elétrica). É o que o provedor usa nos troncos principais, o chamado **backbone**, e também até a casa do cliente.
- **Wi-Fi (sem fio):** usa ondas de rádio. Prático, mas mais sujeito a interferência, parede e distância. Boa parte dos chamados de "internet lenta" é problema de Wi-Fi, não do link.

### O caminho da fibra até a casa do cliente

Na fibra até a casa (chamada **FTTH**), o caminho costuma ser assim:

1. **OLT:** o equipamento do provedor, na central, de onde sai a luz.
2. **Splitter:** um divisor que reparte a mesma fibra pra vários clientes da região, dentro das caixas nos postes.
3. **Drop:** a fibra fininha que vai do poste até a casa.
4. **ONU (ou ONT):** o aparelhinho na casa do cliente que transforma a luz em sinal elétrico. Em muitos casos ela vem junto com o roteador num aparelho só.

As luzes da ONU dizem muito:

- **PON** acesa e fixa: a ONU está conversando com a OLT, tudo certo.
- **PON** piscando: ela está tentando se registrar e não consegue.
- **LOS** acesa (geralmente vermelha): **perda de sinal**. A luz não está chegando: fibra rompida, conector solto ou dobrado. Isso não se resolve reiniciando; costuma precisar de visita técnica.

A força da luz que chega é medida em **dBm** (sempre um número negativo). Quanto mais perto de zero, mais forte o sinal; quanto mais negativo, mais fraco. Cada provedor trabalha com a sua faixa aceitável, então confira com o NOC qual é a nossa. Sinal fraco demais derruba a conexão do cliente várias vezes ao dia.

### Cabo de rede: categoria e porta importam

Nem todo cabo e nem toda porta aguentam a mesma velocidade:

| O que | Velocidade máxima |
| --- | --- |
| Porta Fast Ethernet (100 Mbps) | 100 Mbps |
| Porta Gigabit (1000 Mbps) | 1 Gbps |
| Cabo Cat5e | até 1 Gbps |
| Cabo Cat6 | até 1 Gbps (e mais, em distâncias curtas) |

O elo mais fraco manda. Se o cliente tem plano de 500 mega, mas o PC dele tem uma placa de rede de 100 Mbps, ou o cabo está ruim, **o teste nunca passa de uns 94 Mbps**. Esse é um chamado clássico: "pago 500 e o teste dá 94". Não é o link; é a porta, a placa ou o cabo.

### Wi-Fi: 2,4 GHz x 5 GHz

A maioria dos roteadores tem duas redes:

| | 2,4 GHz | 5 GHz |
| --- | --- | --- |
| Alcance | maior, passa melhor por parede | menor |
| Velocidade | menor | maior |
| Interferência | muita (vizinhos, micro-ondas, Bluetooth) | bem menos |

Regra prática: **perto do roteador, 5 GHz; longe, 2,4 GHz**. Muitos aparelhos antigos (e várias câmeras e lâmpadas inteligentes) só enxergam 2,4 GHz.

Outras coisas que derrubam o Wi-Fi: paredes grossas, espelhos, aquários, roteador dentro de armário ou no chão, e muitos aparelhos conectados ao mesmo tempo. Pra casas grandes, a saída é **repetidor** ou **rede mesh** (vários aparelhos que formam uma rede só).

### A rede local e o switch

Dentro de uma casa ou empresa, os aparelhos formam uma **rede local**. Quem liga todos eles é o **switch**.

O switch é esperto: ele aprende quem está em cada porta e entrega o dado **só pra porta certa**, em vez de mandar pra todo mundo. Ele se guia pelo endereço **MAC** (o número de fábrica de cada placa de rede) e guarda essa lista numa **tabela MAC**. Quando ainda não sabe onde está o destino, ele manda pra todas as portas (menos a de origem) pra descobrir — isso se chama *flood*.

### MAC e o quadro

Na rede local, o pedaço de dado ganha um nome especial: **quadro** (em inglês, *frame*). O quadro carrega o endereço MAC de origem e de destino, pra entrega dentro daquela rede.

Um endereço MAC tem 12 dígitos em hexadecimal (números de 0 a 9 e letras de A a F), tipo \`A4:5E:60:1B:2C:9F\`. Os primeiros 6 dígitos dizem o **fabricante** da placa.

### ARP: como achar o MAC de quem eu só sei o IP

Os programas falam com IP, mas a entrega na rede local precisa do MAC. Pra descobrir, o aparelho usa o **ARP**: ele grita pra rede toda "**quem tem o IP 192.168.0.1? Me diz seu MAC**". O dono daquele IP responde, e o aparelho anota a resposta numa tabelinha pra não perguntar de novo.

Uma forma de lembrar a diferença que vem no próximo capítulo:

- **MAC** = nome de fábrica, fixo, só vale **dentro da rede local**.
- **IP** = endereço que pode mudar, serve pra **chegar de longe** (próximo capítulo).

### Na prática no SAC

- **LOS vermelha** na ONU: luz não chega. Confira se o cabinho de fibra está bem encaixado e sem dobra; se continuar, é visita técnica.
- **"Pago 500 e no PC dá 94"**: porta, placa ou cabo de 100 Mbps. Peça pra testar pelo Wi-Fi 5 GHz ou em outro aparelho.
- **"No quarto a internet some"**: distância e paredes. Sugira a rede 2,4 GHz lá, ou repetidor/mesh.

### 📌 Resumo do capítulo

- O sinal viaja por **cabo**, **fibra** (luz, longe, sem interferência) ou **Wi-Fi** (rádio, prático mas instável).
- Caminho da fibra: **OLT → splitter → drop → ONU**. **LOS** acesa = a luz não chega.
- Plano alto com teste parado em ~94 Mbps = **porta, placa ou cabo de 100 Mbps**.
- Wi-Fi: **5 GHz** é mais rápido, **2,4 GHz** alcança mais.
- O **switch** entrega pela porta certa usando o **MAC**; quando não sabe, faz *flood*. Na rede local o pedaço se chama **quadro**.
- O **ARP** descobre o MAC de quem tem um certo IP.
`;
