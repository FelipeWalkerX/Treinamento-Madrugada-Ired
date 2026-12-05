// senhas (guarda so o hash, nunca a senha)
// bibliotecas
import "server-only";
import { scryptSync, randomBytes, timingSafeEqual } from "crypto";

export function gerarHash(senha) {
  const sal = randomBytes(16).toString("hex");
  const hash = scryptSync(String(senha), sal, 64).toString("hex");
  return "scrypt$" + sal + "$" + hash;
}

export function conferirSenha(senha, guardado) {
  const partes = String(guardado || "").split("$");
  if (partes.length !== 3 || partes[0] !== "scrypt") return false;
  const esperado = Buffer.from(partes[2], "hex");
  const calculado = scryptSync(String(senha), partes[1], 64);
  return esperado.length === calculado.length && timingSafeEqual(esperado, calculado);
}

// compara dois textos sem vazar tempo (usado na senha do admin)
export function textosIguais(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
}

// senha temporaria facil de ditar (sem 0/O, 1/l)
export function gerarSenhaTemporaria() {
  const letras = "abcdefghjkmnpqrstuvwxyz23456789";
  const bytes = randomBytes(8);
  let senha = "";
  for (let i = 0; i < 8; i++) {
    senha = senha + letras[bytes[i] % letras.length];
  }
  return senha;
}
