// semanas liberadas (muda o numero em config/liberacao.json)
// bibliotecas
import "server-only";
import config from "@/config/liberacao.json";

// quantas semanas estao abertas (ex.: 3 = semanas 1, 2 e 3)
export function semanasLiberadas() {
  return Number(config.semanasLiberadas) || 0;
}

// true se a semana "numero" ja pode ser vista pela equipe
export function estaLiberada(numero) {
  return numero >= 1 && numero <= semanasLiberadas();
}
