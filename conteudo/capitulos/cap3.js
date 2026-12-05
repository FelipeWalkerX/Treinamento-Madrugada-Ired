// capitulo 3 (semana 3): endereco IP
// bibliotecas
import "server-only";

export const texto = `
O **endereço IP** é o que identifica cada aparelho na rede, como um CEP. É por ele que os dados sabem pra onde ir. No formato IPv4, são quatro números de 0 a 255 separados por ponto, tipo \`192.168.0.10\`. Cada um desses quatro números se chama **octeto** (porque, por dentro, cada um ocupa 8 bits).

### Três coisas que andam sempre juntas

Quando um aparelho se conecta, ele precisa de três informações:

- **Endereço IP:** o CEP do aparelho.
- **Máscara de sub-rede:** diz qual parte do IP é a **rua** (a rede) e qual é o **número da casa** (o aparelho). Ex.: \`255.255.255.0\`.
- **Gateway padrão:** o endereço do **roteador**. É a porta de saída pra falar com o mundo fora da rede local (a internet).

Com a máscara \`255.255.255.0\`, os três primeiros números são a rua e o último é a casa. Então \`192.168.0.10\` e \`192.168.0.25\` moram **na mesma rua** e conversam direto. Já \`192.168.1.10\` está em outra rua: pra chegar nele, o pacote precisa passar pelo gateway.

**Guarde esta regra de ouro:** se o gateway estiver errado ou faltando, o aparelho ainda fala com a rede local (outros aparelhos da casa), mas **não acessa a internet**. Esse é um dos chamados mais comuns.

### Público x privado (o coração do provedor)

- **IP privado:** usado só dentro da casa ou empresa. Não aparece na internet. As faixas são \`10.x.x.x\`, \`172.16.x.x\` até \`172.31.x.x\`, e \`192.168.x.x\`. É o IP que o roteador dá pro celular, a TV, o PC. Milhões de casas usam o mesmo \`192.168.0.10\` ao mesmo tempo, sem problema, porque cada uma é uma rede separada.
- **IP público:** é o que **nós, o provedor**, entregamos. Vale na internet e é único no mundo. Normalmente é um só por cliente, no roteador.
- **NAT:** é a "tradução" que o roteador faz pra vários aparelhos com IP privado saírem na internet usando aquele único IP público. O NAT existe porque **não há IP público suficiente** pra cada aparelho do mundo.

Pense numa empresa: ela tem um endereço na rua (IP público) e várias salas por dentro (IPs privados). Quem vem de fora enxerga só o endereço da rua; a recepção (o NAT) distribui pra sala certa.

### CGNAT: quando nem o roteador tem IP público

Como faltam IPs públicos até pros provedores, muitos usam o **CGNAT**: um NAT grande, dentro do provedor, que faz **vários clientes** dividirem o mesmo IP público. Nesse caso, o IP que aparece no roteador do cliente fica na faixa \`100.64.x.x\` até \`100.127.x.x\`, que é reservada pra isso.

Pra navegar, ver vídeo e jogar, o CGNAT funciona normal. O problema é quando o cliente precisa que alguém **de fora** chegue até ele:

- acessar **câmeras** ou DVR pelo celular, fora de casa;
- hospedar servidor de jogo ou site;
- acesso remoto ao PC de casa.

Pra isso, ele precisa de um **IP público só dele** (às vezes chamado de IP público dedicado ou IP fixo). Muitos aplicativos de câmera hoje funcionam pela nuvem do fabricante e dispensam isso, mas os antigos não.

### IP dinâmico x IP fixo

- **Dinâmico:** pode mudar de tempos em tempos (por exemplo, quando o roteador reinicia). É o padrão.
- **Fixo:** é sempre o mesmo. Empresas com servidor, câmera ou VPN costumam precisar.

### Como descobrir o IP

- **No Windows:** o comando \`ipconfig\` mostra o IP, a máscara e o gateway do PC (IP **privado**).
- **No celular:** nas configurações do Wi-Fi, tocando na rede conectada.
- **IP público:** sites como "meu IP" mostram com qual IP o cliente aparece na internet. Se for diferente do IP que está no roteador, tem CGNAT no caminho.

### Um sinal que vale ouro: 169.254

Se um aparelho aparece com IP começando em \`169.254\`, decore: ele foi configurado pra pegar IP automático, mas **não conseguiu**. Na prática, está sem endereço válido e sem internet. Reiniciar o roteador costuma resolver. (Veremos o porquê no Capítulo 6, no DHCP.)

E um endereço especial: \`127.0.0.1\` é o **loopback**, o aparelho falando consigo mesmo. Serve pra testes.

### Na prática no SAC

- **"A impressora imprime, mas nenhum site abre"**: fala com a rede local e não com a internet. Suspeite do **gateway**.
- **"Não consigo ver minhas câmeras de fora de casa"**: confira se o IP do roteador está na faixa \`100.64\`–\`100.127\`. Se estiver, é CGNAT, e ele vai precisar de IP público.
- **Notebook com 169.254**: não pegou IP. Reinicie o roteador e, se precisar, desconecte e reconecte o Wi-Fi.

### 📌 Resumo do capítulo

- O **IP** é o CEP do aparelho; junto vêm a **máscara** (rua x casa) e o **gateway** (saída pra internet).
- Gateway errado = fala com a rede local, mas **sem internet**.
- **IP privado** fica dentro de casa (\`10.\`, \`172.16-31.\`, \`192.168.\`); **IP público** é o que o provedor dá.
- O **NAT** deixa vários aparelhos privados saírem por um único IP público. O **CGNAT** faz vários **clientes** dividirem um IP público (faixa \`100.64\`–\`100.127\`).
- Câmera, servidor ou acesso remoto vindo de fora = precisa de **IP público**.
- IP começando em **169.254** = o aparelho não conseguiu pegar endereço; **127.0.0.1** = loopback.
`;
