// layout de todas as paginas (cabecalho + conteudo)
// bibliotecas
import Link from "next/link";
import { sessaoAtual } from "@/lib/sessao";
import { buscarUsuario } from "@/lib/usuarios";
import "./globals.css";

export const metadata = {
  title: "Treinamento de Redes — Equipe da Madrugada",
  description: "Curso de redes em 9 semanas, baseado no CCNA",
};

export default async function RootLayout({ children }) {
  const sessao = await sessaoAtual();

  // nome pra mostrar no topo
  let nome = null;
  if (sessao && sessao.p === "admin") {
    nome = "Instrutor (admin)";
  } else if (sessao) {
    const conta = await buscarUsuario(sessao.u);
    if (conta) nome = conta.nome.split(" ")[0];
  }

  return (
    <html lang="pt-BR">
      <body>
        <header className="topo">
          <div className="topo-esq">
            <Link href="/" className="marca">
              Treinamento de Redes
            </Link>
            <span className="subtitulo">Equipe da madrugada</span>
          </div>
          {nome && (
            <div className="topo-dir">
              <span>{nome}</span>
              {sessao.p === "admin" ? (
                <Link href="/admin">Admin</Link>
              ) : (
                <Link href="/trocar-senha">Trocar senha</Link>
              )}
              <form method="post" action="/api/logout">
                <button type="submit" className="botao-link">
                  Sair
                </button>
              </form>
            </div>
          )}
        </header>
        <main className="conteudo">{children}</main>
      </body>
    </html>
  );
}
