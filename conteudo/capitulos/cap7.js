// capitulo 7 (semana 8): montando, protegendo e achando defeito
// bibliotecas
import "server-only";

export const texto = `
Este capítulo junta tudo: como uma rede pequena é organizada, como protegê-la e, principalmente, como achar defeito, que é o nosso dia a dia.

### Switch x roteador

- **Switch (trabalha com MAC):** liga os aparelhos **dentro da mesma rede local**.
- **Roteador (trabalha com IP):** liga **redes diferentes** e com a internet. Costuma ser o **gateway**.
- **Ponto de acesso (AP):** o que transforma a rede com fio em Wi-Fi.

Na casa do cliente, o aparelho do provedor junta tudo num caixote só: roteador, switch, Wi-Fi e, muitas vezes, a ONU da fibra.

### Como o roteador escolhe o caminho

O roteador guarda uma **tabela de rotas**: uma lista de "pra chegar na rede X, mande por tal saída". Quando chega um pacote, ele olha o IP de destino e procura na tabela. Se o destino não está em nenhuma linha, ele manda pela **rota padrão** (a saída "pra todo o resto", que na casa do cliente é o link do provedor).

Cada roteador do caminho faz isso, um pulo de cada vez. Cada pulo se chama **salto** (*hop*).

### VLAN: várias redes no mesmo switch

**VLAN** é uma forma de dividir um switch em várias redes separadas, sem comprar outro switch. Exemplo: numa empresa, as portas 1 a 8 ficam na VLAN dos computadores e as portas 9 a 12 na VLAN das câmeras. Mesmo ligados no mesmo aparelho, os dois grupos não se enxergam. Nos equipamentos do provedor, as VLANs também separam os serviços (internet, voz, gerência).

### Segurança básica

Algumas ideias simples que protegem muito:

- **Senha forte:** nada de \`123456\` ou \`senha\`. Senhas comuns são as primeiras que um atacante tenta.
- **Trocar a senha padrão do roteador:** a senha de fábrica do painel do roteador costuma estar na internet.
- **Wi-Fi com WPA2 ou WPA3:** são os padrões de criptografia seguros. Rede **aberta** ou com **WEP** (antigo) é fácil de invadir.
- **WPS desligado:** aquele botão de conectar sem senha tem falhas conhecidas.
- **Rede de convidados:** visitas usam uma rede separada e não enxergam os aparelhos da casa.
- **Firewall:** filtra o que entra e sai da rede, bloqueando tráfego indesejado.
- **Manter atualizado:** aparelho sem atualização é porta aberta pra vírus e invasão.
- **Acesso remoto seguro:** usar **SSH** (criptografado) no lugar do Telnet (que manda tudo aberto, inclusive a senha).

### As ferramentas de diagnóstico

Esses comandos rodam no Prompt de Comando do Windows (tecla Windows, digite **cmd**, Enter):

| Comando | Pra que serve |
| --- | --- |
| \`ipconfig\` | Mostra o IP, máscara e gateway do próprio aparelho |
| \`ipconfig /all\` | O mesmo, mais o MAC, os servidores DNS e se veio por DHCP |
| \`ipconfig /release\` e \`/renew\` | Devolve e pede um IP novo |
| \`ipconfig /flushdns\` | Limpa o cache de DNS |
| \`ping <ip ou site>\` | Testa se há conexão e mede o tempo de resposta |
| \`ping -t <ip>\` | Pinga sem parar (Ctrl+C pra parar) |
| \`nslookup <site>\` | Testa se o DNS está resolvendo o nome |
| \`tracert <site>\` | Mostra o caminho até o destino e onde trava |
| \`arp -a\` | Mostra a tabela ARP: IPs e MACs que o PC conhece na rede local |

### Lendo o tracert

O \`tracert\` mostra cada **salto** até o destino, com o tempo de cada um. O primeiro salto é quase sempre o **roteador do cliente**; os seguintes, os equipamentos do provedor e da internet.

- Se o tempo **dispara a partir de um salto e continua alto** até o final, o problema está naquele trecho.
- Uma linha com \`* * *\` sozinha **nem sempre é problema**: muitos roteadores simplesmente não respondem ao tracert, mas deixam o tráfego passar.
- Se **tudo depois** de um certo salto vira \`* * *\`, o caminho está quebrado ali.
- Se nem o **primeiro salto** responde, o problema está dentro da casa do cliente (cabo, Wi-Fi, roteador).

### Roteiro mental pra um chamado de "sem internet"

1. **Veja o IP do cliente** (\`ipconfig\`). Se começa com \`169.254\`, é **DHCP**: reinicie o roteador.
2. **Faça \`ping\` no gateway** (o IP do roteador, que aparece no \`ipconfig\`). Se não responde, o problema é entre o aparelho e o roteador: cabo ou Wi-Fi.
3. **Faça \`ping\` num IP** conhecido da internet (\`8.8.8.8\`). Se responde, a conexão com o provedor está de pé.
4. **Faça \`ping\` num nome de site.** Se o IP respondia mas o nome não, é **DNS**.
5. **Se nada além do roteador responde**, o problema está antes: sinal da fibra (luzes da ONU), roteador ou o link do próprio provedor.

### Roteiro pra um chamado de "internet lenta"

1. **Teste no cabo, perto do roteador.** Se no cabo a velocidade está boa, o problema é o **Wi-Fi** (distância, parede, interferência, rede de 2,4 GHz).
2. **Confira a porta e o cabo.** Teste parado em ~94 Mbps num plano maior = porta, placa ou cabo de 100 Mbps.
3. **Veja quantos aparelhos estão usando.** Download grande, atualização de jogo ou várias TVs em 4K dividem a banda.
4. **Olhe a latência e a perda** com \`ping -t\`. Velocidade boa com perda = sensação de lentidão e travadas.
5. **Pergunte o horário.** Lentidão só à noite em todos os aparelhos pode ser congestionamento; vale registrar e encaminhar.

### Sinais que já entregam a causa

- IP \`169.254\` → falha de DHCP (não pegou endereço).
- Abre por IP mas não por nome → **DNS**.
- Fala com a rede local mas não com a internet → **gateway** errado.
- Voz/vídeo picotado com sites normais → **perda de pacotes** (afeta o UDP).
- **LOS** vermelha na ONU → a luz da fibra não chega.
- Teste parado em ~94 Mbps → algo de **100 Mbps** no caminho.
- IP do roteador em \`100.64\`–\`100.127\` e câmera sem acesso externo → **CGNAT**.

### 📌 Resumo do capítulo

- **Switch** liga a rede local (MAC); **roteador** liga redes e é o gateway (IP), usando a **tabela de rotas**. **VLAN** divide um switch em redes separadas.
- Segurança básica: **senha forte, trocar senha padrão, WPA2/WPA3, WPS desligado, firewall, atualização e SSH** no lugar do Telnet.
- Ferramentas: **ipconfig, ping, nslookup, tracert, arp -a**.
- No **tracert**, \`* * *\` isolado é normal; tudo parando a partir de um salto é problema ali.
- Sem internet: IP → ping no gateway → ping por IP → ping por nome → se nada, é antes (físico/link).
- Lenta: cabo x Wi-Fi → porta/cabo → aparelhos usando → latência e perda → horário.
`;
