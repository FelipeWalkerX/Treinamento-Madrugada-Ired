// capitulo 6 (semana 7): os servicos do dia a dia
// bibliotecas
import "server-only";

export const texto = `
Aqui entram os serviços que a gente usa o tempo todo, muitos deles por trás dos chamados.

### TCP e UDP: dois jeitos de entregar

A camada de transporte entrega os dados de dois jeitos:

- **TCP = confiável.** Faz um acordo antes, confirma cada pedaço e reenvia o que se perder. É mais lento, mas garante que chega tudo e na ordem. Usado em site, e-mail e download.
- **UDP = rápido.** Não confirma nada, só manda. É leve e veloz, mas pode perder pedaços. Usado em **voz, vídeo ao vivo e jogos**.

Isso explica um chamado clássico: ligação de voz (como o **Native**) e chamada de vídeo usam **UDP**. Quando a conexão do cliente tem perda de pacotes, a voz fica picotada ou robotizada, **mesmo que os sites abram normal**.

### O aperto de mão do TCP

Antes de mandar qualquer dado, o TCP abre a conexão com um "aperto de mão" em três passos (o **three-way handshake**):

1. **SYN:** "quero conversar com você."
2. **SYN-ACK:** "beleza, também quero."
3. **ACK:** "combinado, vamos começar."

Só depois disso os dados começam a ir. É parte do motivo de o TCP ser mais lento que o UDP, que simplesmente sai mandando.

### Porta: o ramal do programa

Num mesmo aparelho rodam vários programas. A **porta** é o número que diz qual deles vai receber o dado. O IP leva até a máquina; a porta leva até o programa certo. Pense num prédio: o IP é o endereço do prédio, e a porta é o número do apartamento.

| Porta | Serviço | Pra que é |
| --- | --- | --- |
| 22 | SSH | acesso remoto seguro |
| 23 | Telnet | acesso remoto **sem** segurança (evite) |
| 53 | DNS | resolver nome em IP |
| 67 / 68 | DHCP | entregar IP automático |
| 80 | HTTP | sites (sem cadeado) |
| 443 | HTTPS | sites com cadeado (seguro) |
| 25 / 110 / 143 | SMTP / POP3 / IMAP | enviar / baixar / ler e-mail |
| 3389 | RDP | área de trabalho remota do Windows |

### HTTP x HTTPS

- **HTTP:** a página viaja **aberta**. Quem estiver no meio do caminho consegue ler.
- **HTTPS:** a página viaja **criptografada** (embaralhada). É o **cadeado** na barra do navegador. Hoje quase todo site usa.

Se o navegador mostrar aviso de "conexão não é segura" em vários sites ao mesmo tempo, desconfie da **data e hora** do computador: com o relógio errado, os certificados dos sites parecem vencidos.

### DNS: a lista telefônica da internet

Ninguém decora o IP dos sites; a gente digita o nome (\`google.com\`). O **DNS** é quem **traduz o nome no IP**. Sem ele, você até alcança o site pelo número, mas não pelo nome.

Como funciona, simplificado:

1. O aparelho pergunta pro **servidor DNS** que ele recebeu (geralmente o do provedor, entregue pelo roteador): "qual o IP de google.com?"
2. O servidor responde com o IP.
3. O aparelho guarda a resposta por um tempo (o **cache**), pra não perguntar de novo a cada clique.

Servidores DNS públicos bem conhecidos: \`8.8.8.8\` (Google) e \`1.1.1.1\` (Cloudflare). Eles servem pra **testar**: se trocando o DNS o site abre, o problema estava no DNS que o aparelho usava.

Comandos úteis:

- \`nslookup google.com\` pergunta ao DNS o IP de um site. Se der erro, o DNS não está respondendo.
- \`ipconfig /flushdns\` **apaga o cache** de DNS do Windows. Resolve quando um site mudou de IP e o PC ainda guarda o endereço velho.

- **Como reconhecer no chamado:** o cliente diz que "nenhum site abre", mas abre quando você testa por IP. Abre por número e não por nome = **DNS**.

### DHCP: o porteiro que entrega endereços

Em vez de configurar IP na mão em cada aparelho, o **DHCP entrega IP automaticamente** (com máscara, gateway e DNS juntos). É ele que faz o celular pegar IP sozinho ao entrar no Wi-Fi. Na casa do cliente, quem faz o papel de servidor DHCP é o **roteador**.

A conversa do DHCP tem quatro mensagens, que formam a palavra **DORA**:

1. **Discover:** o aparelho grita pra rede toda: "tem algum servidor DHCP aí?"
2. **Offer:** o servidor responde: "tenho, pode usar este IP."
3. **Request:** o aparelho: "quero esse IP, então."
4. **Ack:** o servidor confirma: "está reservado pra você."

O IP não é pra sempre: ele vem com um prazo, a **concessão** (*lease*). Antes de vencer, o aparelho renova sozinho.

Comandos do Windows:

- \`ipconfig /release\` devolve o IP.
- \`ipconfig /renew\` pede um IP novo (faz o DORA de novo).

- **Como reconhecer no chamado:** o aparelho aparece com IP **\`169.254\`** (aquele do Capítulo 3). Significa que ele pediu IP e **ninguém respondeu**. Reiniciar o roteador costuma resolver.

### Na prática no SAC

- **"Nenhum site abre, mas o WhatsApp funciona"**: um aplicativo que já estava conectado pode continuar funcionando por um tempo, porque já tinha o endereço guardado; o navegador, ao abrir um site, precisa perguntar ao DNS. Teste \`ping 8.8.8.8\` (funciona?) e \`nslookup google.com\` (falha?). Se for isso, é **DNS**.
- **"Só um site não abre"**: \`ipconfig /flushdns\` e teste em outro navegador ou aparelho. Se não abrir em lugar nenhum, o problema pode ser do próprio site.
- **"A ligação picota, mas a internet está ótima"**: perda de pacotes e jitter atrapalham o **UDP**. Faça \`ping -t\` e olhe a perda.

### 📌 Resumo do capítulo

- **TCP** é confiável (confirma tudo, abre com **SYN, SYN-ACK, ACK**); **UDP** é rápido (voz, vídeo, jogos).
- Voz/vídeo picotado com sites normais = perda de pacotes afetando o **UDP**.
- A **porta** diz qual programa recebe; decore as principais (22, 53, 67/68, 80, 443).
- **HTTPS** = cadeado, criptografado. Aviso de segurança em todo site = confira data e hora do PC.
- **DNS** = traduz nome em IP. Abre por IP mas não por nome = DNS. \`nslookup\` testa; \`ipconfig /flushdns\` limpa o cache.
- **DHCP** = entrega IP automático em quatro passos (**DORA**). IP \`169.254\` = o DHCP falhou.
`;
