// layout de todas as paginas (topo vermelho + conteudo) 
// bibliotecas
import Link from "next/link";
import { sessaoAtual } from "@/lib/sessao";
import { buscarUsuario } from "@/lib/usuarios";
import "./globals.css";

export const metadata = {
  title: "Treinamento IRED — Introdução a redes",
  description: "Curso de introdução a redes em 9 semanas para a equipe da madrugada",
};

// iniciais pro avatar (ex.: "Allan Felipe da Silva" -> "AS")
function iniciais(nome) {
  const partes = nome.trim().split(/\s+/);
  let texto = partes[0][0];
  if (partes.length > 1) texto = texto + partes[partes.length - 1][0];
  return texto.toUpperCase();
}

export default async function RootLayout({ children }) {
  const sessao = await sessaoAtual();

  // quem esta logado (nome e papel pro chip do topo)
  let nome = null;
  let papel = "";
  if (sessao && sessao.p === "admin") {
    nome = "Instrutor";
    papel = "Administrador";
  } else if (sessao) {
    const conta = await buscarUsuario(sessao.u);
    if (conta) {
      nome = conta.nome;
      papel = "Participante";
    }
  }

  return (
    <html lang="pt-BR">
      <body>
        <header className="topo">
          <Link href="/" className="marca">
            <span className="marca-logo">IRED</span>
            <span className="marca-textos">
              <strong>Treinamento IRED</strong>
              <small>Introdução a redes</small>
            </span>
          </Link>

          {nome && (
            <nav className="topo-acoes">
              <Link href="/" className="pilula">
                Curso
              </Link>
              {sessao.p === "admin" ? (
                <Link href="/admin" className="pilula">
                  Painel admin
                </Link>
              ) : (
                <Link href="/trocar-senha" className="pilula">
                  Trocar senha
                </Link>
              )}
              <div className="chip-usuario">
                <span className="avatar">{iniciais(nome)}</span>
                <span className="chip-textos">
                  <strong>{nome}</strong>
                  <small>{papel}</small>
                </span>
              </div>
              <form method="post" action="/api/logout">
                <button type="submit" className="pilula">
                  Sair
                </button>
              </form>
            </nav>
          )}
        </header>
        <main className="conteudo">{children}</main>
        <footer className="rodape">Produzido por Allan Felipe</footer>
      </body>
    </html>
  );
}
