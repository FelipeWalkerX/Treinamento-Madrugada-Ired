// capitulo 5 (semana 6): IPv6 e o ping (ICMP)
// bibliotecas
import "server-only";

export const texto = `
### Por que o IPv6 existe

O IPv4 (aquele de quatro números) tem cerca de 4 bilhões de endereços, e eles **acabaram**. Com tanto celular, TV e aparelho conectado, não sobrou IP pra todo mundo. O **IPv6** foi criado pra resolver: são tantos endereços que dá pra cada aparelho do mundo ter o seu próprio. Por isso o IPv6 **não precisa de NAT** (nem de CGNAT).

### Como é um endereço IPv6

Um endereço IPv6 tem **128 bits** (o IPv4 tem 32), escritos em **8 grupos** de 4 dígitos em **hexadecimal** (0 a 9 e a até f), separados por dois-pontos. Tipo \`2001:0db8:0000:0000:0000:ff00:0042:8329\`. Pra encurtar, há duas regras simples:

1. Apagar os zeros à esquerda de cada grupo.
2. Trocar uma sequência de grupos só de zero por \`::\` (isso só pode ser feito **uma vez**).

Assim o exemplo vira \`2001:db8::ff00:42:8329\`.

Por que o \`::\` só pode aparecer uma vez? Porque, se aparecesse duas vezes, não daria pra saber quantos grupos de zero cada um esconde.

### Três tipos que dá pra reconhecer de cara

| Começa com | Tipo | Pra que serve |
| --- | --- | --- |
| \`fe80\` | Link-local | Só dentro da rede local, não sai pra internet |
| \`2000\` a \`3fff\` | Global | Público, funciona na internet |
| \`::1\` | Loopback | O aparelho falando consigo mesmo |

Macete: \`fe80\` é sempre local, e \`::1\` é o "falar consigo mesmo" (igual ao \`127.0.0.1\` do IPv4). Todo aparelho com IPv6 ligado tem um \`fe80\`, mesmo sem internet; ter só ele **não** quer dizer que o IPv6 do cliente está funcionando.

### Prefixo e "pilha dupla"

- **Prefixo:** no IPv6, o provedor entrega pro roteador do cliente um **bloco** de endereços (um prefixo), e não um endereço só. Dentro da casa, cada aparelho monta seu próprio endereço a partir desse prefixo. Numa rede local, o padrão é o prefixo \`/64\`.
- **Pilha dupla (dual stack):** hoje quase todo cliente usa **IPv4 e IPv6 ao mesmo tempo**. O aparelho tenta pelo IPv6 e, se o site não tiver, vai pelo IPv4. Por isso um problema só no IPv6 pode deixar alguns sites lentos ou fora, enquanto outros abrem normal.

### O ping (ICMP): sua primeira ferramenta

O **ICMP** é o protocolo das mensagens de teste e erro da rede. A ferramenta mais famosa dele é o **ping**.

O ping funciona como um "olá, você está aí?". Você manda um ping pra um IP ou site e, se ele responde, você sabe que:

- existe caminho até lá, e
- dá pra medir quanto tempo a resposta demora (quanto menor, melhor).

### Lendo o resultado do ping

No Windows, \`ping 8.8.8.8\` manda 4 pacotes e mostra uma linha por resposta, tipo:

\`Resposta de 8.8.8.8: bytes=32 tempo=18ms TTL=117\`

- **tempo:** a latência daquele pacote, em ms.
- **TTL:** um contador de "saltos" que diminui a cada roteador no caminho. Não precisa se preocupar com ele agora.
- No final vem o resumo: **enviados, recebidos e perdidos**, com a **% de perda**.

Como interpretar (valores de referência pra um destino no Brasil):

| Resultado | O que significa |
| --- | --- |
| Tempo até ~30 ms, 0% de perda | Conexão saudável |
| Tempo alto (100 ms ou mais) | Atraso: jogo e chamada sofrem |
| Tempo que varia muito entre as linhas | **Jitter** (instabilidade): voz picota |
| Qualquer % de perda | Pacotes sumindo: problema de verdade |
| "Esgotado o tempo limite do pedido" | Aquele pacote não voltou |
| "Host de destino inacessível" | Não existe caminho até o destino |

Dicas de uso:

- \`ping -t 8.8.8.8\` fica pingando sem parar até você apertar **Ctrl+C**. Ótimo pra ver se a conexão cai de vez em quando.
- \`ping -n 50 8.8.8.8\` manda 50 pacotes, e o resumo no final mostra a % de perda.
- Alguns servidores **bloqueiam ping** de propósito. "Esgotado o tempo limite" num site específico nem sempre quer dizer problema; teste também um destino conhecido, como \`8.8.8.8\`.

### Ping por IP x ping por nome

No suporte, o ping é o primeiro teste: \`ping\` num IP conhecido mostra se a conexão está de pé. Se o ping por IP funciona mas por **nome** (ex.: \`ping google.com\`) não, o problema é de **DNS** (veremos no próximo capítulo).

### Na prática no SAC

- **"A internet cai toda hora"**: peça um \`ping -t 8.8.8.8\` por alguns minutos. Sequências de "esgotado" mostram as quedas.
- **"Chamada de vídeo picota"**: olhe o **jitter** e a **perda** no ping, mais que a velocidade.
- **"Só alguns sites não abrem"**: pode ser problema só no IPv6. Vale testar com o IPv6 desligado no aparelho e comparar.

### 📌 Resumo do capítulo

- O **IPv4 acabou**; o **IPv6** tem 128 bits, endereço de sobra e **dispensa o NAT**.
- Pra encurtar IPv6: tira zero à esquerda e troca grupos de zero por \`::\` (uma vez só).
- Tipos: **\`fe80\`** = local, **\`2000–3fff\`** = global/público, **\`::1\`** = loopback. Quase todo cliente usa **IPv4 e IPv6 juntos**.
- O **ICMP** é o protocolo de teste; o **ping** verifica se há conexão e mede o tempo.
- No ping, olhe **tempo** (latência), **variação** (jitter) e **% de perda**. \`-t\` pinga sem parar.
- Ping por IP funciona, mas por nome não = problema de **DNS**.
`;
