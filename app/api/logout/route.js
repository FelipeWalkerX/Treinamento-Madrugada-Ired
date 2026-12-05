// POST /api/logout -> apaga o cookie e volta pro login
// bibliotecas
import { fecharSessao } from "@/lib/sessao";

export async function POST(request) {
  await fecharSessao();
  return Response.redirect(new URL("/login", request.url), 303);
}
