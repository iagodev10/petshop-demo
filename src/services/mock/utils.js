// Simula o tempo de resposta de uma API (300 ms)
export const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

// Lê uma lista salva no navegador (localStorage).
// Se ainda não existir, grava a lista inicial (seed) e devolve ela.
export function lerLista(chave, seed) {
  const salvo = localStorage.getItem(chave);
  if (salvo) return JSON.parse(salvo);
  localStorage.setItem(chave, JSON.stringify(seed));
  return seed;
}

export function salvarLista(chave, lista) {
  localStorage.setItem(chave, JSON.stringify(lista));
}

// Datas relativas a HOJE, para a demo sempre parecer atual
export function diasAtras(dias) {
  const data = new Date();
  data.setDate(data.getDate() - dias);
  return data.toISOString();
}

export function diasDepois(dias, hora = 14, minuto = 0) {
  const data = new Date();
  data.setDate(data.getDate() + dias);
  data.setHours(hora, minuto, 0, 0);
  return data.toISOString();
}