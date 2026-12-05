// GET /api/admin/csv -> baixa as tentativas em CSV (so admin, ?semana=4 filtra)
// bibliotecas
import { sessaoAtual } from "@/lib/sessao";
import { listarEnvios } from "@/lib/armazenamento";
import { montarCsv } from "@/lib/csv";

export async function GET(request) {
  const sessao = await sessaoAtual();
  if (!sessao || sessao.p !== "admin") {
    return new Response("Só o admin pode baixar.", { status: 401 });
  }

  const filtro = new URL(request.url).searchParams.get("semana");
  const todos = await listarEnvios();
  const envios = [];
  for (const envio of todos) {
    if (!filtro || String(envio.semana) === filtro) envios.push(envio);
  }

  const nomeArquivo = filtro ? "tentativas-semana-" + Number(filtro) + ".csv" : "tentativas-todas.csv";
  return new Response(montarCsv(envios), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="' + nomeArquivo + '"',
      "Cache-Control": "no-store",
    },
  });
}
