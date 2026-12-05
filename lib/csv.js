// monta o CSV das tentativas (separador ; pro Excel)
// bibliotecas
import "server-only";

// data no horario de Brasilia, tipo 04/12/2026 22:30
export function dataBrasil(iso) {
  return new Date(iso)
    .toLocaleString("pt-BR", {
      timeZone: "America/Sao_Paulo",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
    .replace(",", "");
}

// coloca o campo entre aspas e protege contra formula no Excel (=, +, -, @)
function campo(valor) {
  let texto = String(valor);
  if (/^[=+\-@]/.test(texto)) {
    texto = "'" + texto;
  }
  return '"' + texto.replace(/"/g, '""') + '"';
}

export function montarCsv(envios) {
  const linhas = [];
  linhas.push(
    ["data_hora", "usuario", "nome", "semana", "atividade", "tentativa", "acertos", "total", "porcentagem", "respostas", "resumo_ia"].join(";")
  );
  for (const envio of envios) {
    linhas.push(
      [
        campo(dataBrasil(envio.dataHora)),
        campo(envio.usuario),
        campo(envio.nome),
        campo(envio.semana),
        campo(envio.atividade),
        campo(envio.tentativa),
        campo(envio.acertos),
        campo(envio.total),
        campo(envio.porcentagem + "%"),
        campo(envio.respostas),
        campo(envio.resumoIA || ""),
      ].join(";")
    );
  }
  // "﻿" no comeco faz o Excel entender os acentos (UTF-8)
  return "﻿" + linhas.join("\r\n") + "\r\n";
}
