// pagina /admin (so admin)
// bibliotecas
import { exigirAdmin } from "@/lib/sessao";
import { semanasLiberadas } from "@/lib/liberacao";
import { listarUsuarios } from "@/lib/usuarios";
import { listarEnvios } from "@/lib/armazenamento";
import { semanas } from "@/conteudo/semanas";
import { dataBrasil } from "@/lib/csv";
import PainelAdmin from "./PainelAdmin";

export const metadata = { title: "Admin — Treinamento de Redes" };

export default async function Admin() {
  await exigirAdmin(); // sem login de admin, vai pra /login

  const contas = await listarUsuarios();
  const envios = await listarEnvios();

  // so o que a tela precisa (sem hash de senha!)
  const participantes = [];
  for (const conta of contas) {
    participantes.push({
      usuario: conta.usuario,
      nome: conta.nome,
      ativo: conta.ativo,
      precisaTrocarSenha: conta.precisaTrocarSenha,
      ultimoAcesso: conta.ultimoAcesso ? dataBrasil(conta.ultimoAcesso) : "nunca",
    });
  }

  // tentativas, da mais nova pra mais antiga
  const tentativas = [];
  for (let i = envios.length - 1; i >= 0; i--) {
    const envio = envios[i];
    tentativas.push({
      data: dataBrasil(envio.dataHora),
      usuario: envio.usuario,
      nome: envio.nome,
      semana: envio.semana,
      atividade: envio.atividade,
      tentativa: envio.tentativa,
      acertos: envio.acertos,
      total: envio.total,
      porcentagem: envio.porcentagem,
    });
  }

  // lista das atividades com perguntas (pro filtro)
  const atividades = [];
  for (const semana of semanas) {
    if (semana.perguntas.length > 0) {
      atividades.push({ semana: semana.numero, titulo: semana.titulo });
    }
  }

  return (
    <>
      <h1>Painel do instrutor</h1>
      <p className="lead">
        Semanas liberadas: <strong>{semanasLiberadas()}</strong> de 9. Pra liberar a próxima, mude o número em{" "}
        <code>config/liberacao.json</code> e faça o push.
      </p>
      <PainelAdmin participantes={participantes} tentativas={tentativas} atividades={atividades} />
    </>
  );
}
