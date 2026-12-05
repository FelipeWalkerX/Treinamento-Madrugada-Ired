// capitulo 4 (semana 5): sub-redes
// bibliotecas
import "server-only";

export const texto = `
Este capítulo assusta no começo, mas é só uma continha. Vá com calma e faça os exercícios do final com papel e caneta. **Sub-rede** é dividir uma rede grande em pedaços menores.

### Por que dividir uma rede?

- **Organização:** numa empresa, dá pra separar a rede dos computadores, das câmeras e do Wi-Fi de visitantes.
- **Segurança:** quem está numa sub-rede não fala direto com a outra; precisa passar pelo roteador, que pode bloquear.
- **Menos bagunça:** mensagens pra "todo mundo" (broadcast) ficam presas dentro de cada pedaço, em vez de inundar a rede inteira.
- **No provedor:** os blocos de IP que recebemos são divididos entre regiões, equipamentos e clientes.

### O IP por dentro: 32 bits

Lembra que cada octeto ocupa 8 bits? Então um IPv4 inteiro tem **32 bits** (4 × 8). A máscara diz quantos desses 32 bits são da **rede** (a rua); o que sobra é dos **aparelhos** (as casas).

- \`255\` na máscara = aqueles 8 bits são todos da rede.
- \`0\` na máscara = aqueles 8 bits são todos dos aparelhos.

### A máscara e o \`/\`

A máscara diz o tamanho do pedaço. Existe uma forma curta de escrever, com uma barra e um número (chamada **CIDR**): o número é **quantos bits são da rede**. \`/24\` = 24 bits de rede = \`255.255.255.0\`.

Esta tabela resolve quase tudo. Vale imprimir:

| CIDR | Máscara | Tamanho do bloco | Aparelhos (hosts) por bloco |
| --- | --- | --- | --- |
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |
| /29 | 255.255.255.248 | 8 | 6 |
| /30 | 255.255.255.252 | 4 | 2 |

Repare no padrão: cada vez que o número da barra **sobe 1**, o bloco **cai pela metade**. E os aparelhos são sempre o **tamanho do bloco menos 2** (o porquê vem logo abaixo). O \`/30\`, com só 2 aparelhos, é usado em ligações ponto a ponto, tipo entre dois roteadores.

### Os três papéis de cada bloco

Em qualquer sub-rede existem três tipos de endereço:

- O **primeiro** endereço é o da **rede** (o nome do bloco; ninguém usa como aparelho).
- O **último** é o de **broadcast** (serve pra falar com todos de uma vez).
- O que sobra **no meio** são os endereços que dão pra usar nos aparelhos (os **hosts**).

Por isso os hosts são "bloco − 2": um endereço vai pra rede e outro pro broadcast.

### Receita de bolo pra achar rede e broadcast

1. **Tamanho do bloco** = 256 menos o último número da máscara. Ex.: \`.192\` → 256 - 192 = **64**.
2. Os blocos vão de 64 em 64: **0, 64, 128, 192**.
3. Veja em qual bloco o IP cai. O **início do bloco é a rede**; o **último número antes do próximo bloco é o broadcast**.

### Exemplo resolvido 1: \`192.168.1.100/26\`

- Máscara \`/26\` = \`.192\`, então o bloco é de **64**.
- Blocos: 0–63, **64–127**, 128–191, 192–255.
- O \`.100\` cai no bloco **64–127**.
- **Rede** = \`192.168.1.64\`
- **Broadcast** = \`192.168.1.127\`
- **Aparelhos** podem usar de \`.65\` até \`.126\`.

### Exemplo resolvido 2: \`10.0.0.50/28\`

- Máscara \`/28\` = \`.240\`, então o bloco é de 256 - 240 = **16**.
- Blocos: 0–15, 16–31, 32–47, **48–63**, 64–79...
- O \`.50\` cai no bloco **48–63**.
- **Rede** = \`10.0.0.48\`
- **Broadcast** = \`10.0.0.63\`
- **Aparelhos** de \`.49\` até \`.62\` (14 endereços).

Atalho pra conferir: o broadcast é sempre **um a menos** que o início do próximo bloco (64 - 1 = 63).

### Dois IPs estão na mesma rede?

Essa é a pergunta que mais aparece na prática. Ache o bloco de cada um:

- \`192.168.1.10/26\` cai no bloco **0–63**.
- \`192.168.1.70/26\` cai no bloco **64–127**.

Blocos diferentes = **redes diferentes**. Esses dois aparelhos **não** conversam direto, mesmo estando "no mesmo 192.168.1"; o pacote precisa passar pelo gateway. É por isso que, às vezes, dois aparelhos na mesma casa não se enxergam.

### Exercícios pra treinar

Faça antes de olhar as respostas:

1. Qual a rede e o broadcast de \`192.168.0.200/26\`?
2. Quantos aparelhos cabem num \`/27\`?
3. Qual a rede e o broadcast de \`172.16.5.37/29\`?
4. \`10.1.1.20/28\` e \`10.1.1.30/28\` estão na mesma rede?

**Respostas:** (1) bloco 64, cai em 192–255: rede \`.192\`, broadcast \`.255\`. (2) 30 aparelhos (bloco de 32, menos 2). (3) bloco 8, cai em 32–39: rede \`.32\`, broadcast \`.39\`. (4) sim: os dois caem no bloco 16–31.

### 📌 Resumo do capítulo

- Sub-rede é dividir uma rede em pedaços; a **máscara** (ou o \`/\`) diz o tamanho. O IPv4 tem **32 bits**, e o número da barra é quantos são da rede.
- Cada +1 na barra corta o bloco pela metade; **hosts = bloco − 2**.
- Em todo bloco: **primeiro** = rede, **último** = broadcast, **meio** = aparelhos.
- Receita: **tamanho do bloco = 256 - último número da máscara**, ache o bloco, pegue início e fim.
- O broadcast é **um a menos** que o começo do próximo bloco.
- Dois IPs em **blocos diferentes** estão em **redes diferentes** e só se falam pelo gateway.
`;
