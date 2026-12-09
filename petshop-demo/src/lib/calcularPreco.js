import { precos } from '../config/precos';

// calcularPreco('banho', 'grande') -> 85
export function calcularPreco(servicoId, porte) {
  return precos[servicoId]?.[porte] ?? 0;
}

// calcularTotal(['banho', 'tosa'], 'grande') -> 85 + 75 = 160
export function calcularTotal(servicosIds, porte) {
  // reduce percorre a lista somando: começa em 0 e, a cada serviço, soma o preço dele
  return servicosIds.reduce((soma, id) => soma + calcularPreco(id, porte), 0);
}