# Treinamento de Redes — Equipe da Madrugada

Site do curso de redes em 9 semanas (base CCNA). Next.js, tudo na Vercel (front + back nas rotas `/api`),
dados no Vercel Blob.

| Semana | Conteúdo | Tentativas | Depois de enviar a pessoa vê |
| --- | --- | --- | --- |
| 1 a 3 | Módulo 1: Capítulos 1, 2 e 3 (5 perguntas cada) | à vontade | % + o que acertou/errou + a certa + explicação |
| 4 | Checkpoint do Módulo 1 (20 perguntas, mínimo 70%) | 2 | só a % + resumo da IA do que revisar |
| 5 a 8 | Módulo 2: Capítulos 4, 5, 6 e 7 (5 perguntas cada) | à vontade | % + o que acertou/errou + a certa + explicação |
| 9 | Prova final (30 perguntas sobre os 7 capítulos) | 1 | só a % + resumo da IA do que revisar |

Todas as perguntas são obrigatórias (o botão só libera com tudo marcado e o servidor recusa envio incompleto).
Só entra no CSV, e só conta como tentativa, o que foi enviado completo.

## Colocar no ar (uma vez só)

1. Suba esta pasta pra um repositório **privado** no GitHub.
2. Na Vercel: **Add New → Project**, escolha o repositório e clique em **Deploy**.
3. No projeto da Vercel, aba **Storage → Create → Blob**, conecte ao projeto.
   Isso cria sozinho a variável `BLOB_READ_WRITE_TOKEN`.
4. Em **Settings → Environment Variables**, crie:

   | Variável | O que é |
   | --- | --- |
   | `ADMIN_USUARIO` | Seu usuário de admin (ex.: `allan`) |
   | `ADMIN_SENHA` | Sua senha de admin (forte, só sua) |
   | `SESSAO_SEGREDO` | Texto aleatório longo (32+ caracteres) que assina os logins. Gere com `openssl rand -hex 32` ou qualquer gerador de senha |
   | `GROQ_API_KEY` | Chave do Groq (console.groq.com → API Keys) |
   | `GROQ_MODELO` | Opcional. Padrão: `llama-3.3-70b-versatile` |

5. Faça um **Redeploy** pra ele pegar as variáveis.

Se trocar o `SESSAO_SEGREDO`, todo mundo é deslogado (útil se achar que vazou).

## Login e contas

- Entre em `/login` com `ADMIN_USUARIO` e `ADMIN_SENHA`: você cai no **/admin**.
- No /admin, **Cadastrar participante**: nome, usuário (ex.: `maria.souza`) e senha inicial (o botão **Gerar** cria uma).
  Passe usuário e senha pra pessoa.
- No primeiro acesso, a pessoa é obrigada a trocar a senha por uma só dela.
- **Resetar senha** gera uma senha temporária nova (aparece na tela pra você passar). A pessoa troca de novo no
  próximo acesso, e a sessão antiga dela cai na hora.
- **Desativar** bloqueia o login e o envio de respostas, mas mantém o histórico.
- O login dura 7 dias. Ninguém cria conta sozinho.

Onde fica cada coisa: as contas ficam em `usuarios/<usuario>.json` no Blob, **só com o hash da senha** (scrypt),
nunca a senha. O admin não fica no Blob: ele vem das variáveis da Vercel.

## Liberar a semana

Abra `config/liberacao.json` e aumente o número:

```json
{ "semanasLiberadas": 2 }
```

Faça commit + push. A Vercel publica sozinha em ~1 minuto.
Sem login, nenhuma página do curso abre. Semana bloqueada não manda o texto nem as perguntas pro navegador.

## Tentativas e CSV (no /admin)

- A tabela **Tentativas** mostra todo envio (data, nome, semana, nº da tentativa, acertos e nota), do mais novo pro mais antigo.
- Filtre por atividade e clique em **Exportar CSV** (baixa tudo ou só a atividade filtrada).
- O CSV usa `;` e abre direto no Excel. Colunas:
  `data_hora ; usuario ; nome ; semana ; atividade ; tentativa ; acertos ; total ; porcentagem ; respostas ; resumo_ia`
- A coluna `respostas` mostra o gabarito completo pra você (`1:b certa | 2:a errada (certa: c) | ...`),
  inclusive no checkpoint e na prova final.

Pra dar mais uma tentativa a alguém no checkpoint/final, apague um envio dessa pessoa no Vercel Blob
(pasta `respostas/semana-4/<usuario>/`).

## Resumo com IA (Groq)

No checkpoint e na prova final, a IA escreve um resumo curto do que a pessoa precisa revisar.
Ela recebe **só os temas** das perguntas erradas (campo `tema` em `conteudo/semanas.js`) e a nota.
Nunca recebe a pergunta, a alternativa marcada nem a certa, então não tem como entregar o gabarito.
Sem `GROQ_API_KEY`, ou se o Groq falhar/demorar mais de 15 s, o site mostra uma lista simples dos temas.

## Mexer no conteúdo

- Texto de cada capítulo (markdown): `conteudo/capitulos/cap1.js` a `cap7.js`.
- Perguntas semanais (5 por capítulo) e regras de tentativa: `conteudo/semanas.js`.
- Perguntas do checkpoint (20) e da prova final (30): `conteudo/provas.js`.

Nas perguntas do checkpoint e da prova final, preencha o `tema` (é o que vai pra IA).
Escreva as perguntas em qualquer ordem: o site embaralha as alternativas sozinho (sempre na mesma ordem pra
todo mundo) pra resposta certa não cair sempre na mesma letra.

## Rodar no seu PC

Crie um arquivo `.env.local` na raiz:

```
ADMIN_USUARIO=allan
ADMIN_SENHA=uma-senha-de-teste
SESSAO_SEGREDO=qualquer-texto-com-mais-de-16-caracteres
```

Depois:

```bash
npm install
npm run dev
```

Sem o token do Blob, tudo fica na pasta `dados/` (contas e respostas, um arquivo por registro).

## Onde fica cada coisa

| Arquivo | O que faz |
| --- | --- |
| `config/liberacao.json` | Quantas semanas estão abertas |
| `conteudo/semanas.js` | Lista das 9 semanas, perguntas semanais e regras de tentativa (só no servidor) |
| `conteudo/capitulos/` | Texto de cada capítulo |
| `conteudo/provas.js` | Perguntas do checkpoint e da prova final |
| `app/login/` | Tela de login |
| `app/trocar-senha/` | Troca de senha (obrigatória no 1º acesso e depois de reset) |
| `app/admin/` | Painel: cadastro, reset, desativar, tentativas e CSV |
| `app/page.js` | Página inicial com a lista das semanas |
| `app/semana/[numero]/page.js` | Página de cada semana |
| `app/semana/[numero]/Questionario.jsx` | As perguntas (no navegador, sem gabarito) |
| `app/api/login`, `logout`, `trocar-senha` | Entrar, sair e trocar senha |
| `app/api/respostas/route.js` | Confere login e tentativas, corrige, chama a IA, salva e devolve a nota |
| `app/api/admin/usuarios/route.js` | Criar, resetar, ativar/desativar (só admin) |
| `app/api/admin/csv/route.js` | Exporta o CSV (só admin) |
| `lib/sessao.js` | Cookie de login assinado (7 dias) e proteção das páginas |
| `lib/senha.js` | Hash e conferência de senha |
| `lib/usuarios.js` | Contas dos participantes |
| `lib/armazenamento.js` | Lê e grava no Vercel Blob (ou na pasta `dados/`) |
| `lib/groq.js` | Resumo dos erros com o Groq (com plano B sem IA) |
| `lib/csv.js` | Monta o CSV |
