// formatarMoeda(149.9)                      -> "R$ 149,90"
// formatarMoeda(85, { centavos: false })    -> "R$ 85"  (só para valores inteiros)
export function formatarMoeda(valor, { centavos = true } = {}) {
  const casas = centavos ? 2 : 0;
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  });
}