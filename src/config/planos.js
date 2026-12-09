// Catálogo dos planos mensais. Para ajustar preços ou benefícios, edite só este arquivo.
export const planos = [
  {
    id: 'plano-2',
    nome: '2 banhos / mês',
    nomeCurto: 'Plano 2 Banhos / mês',
    banhosPorMes: 2,
    hidratacoesPorMes: 0,
    descontoLoja: 0,
    descontoTaxiDog: 0,
    preco: 140,
    precoAvulso: 170,
    economia: 30,
    precosPorPorte: {
      pequeno: { preco: 95, precoAvulso: 110, economia: 15 },
      medio: { preco: 120, precoAvulso: 140, economia: 20 },
      grande: { preco: 140, precoAvulso: 170, economia: 30 },
    },
    destaque: false,
    selo: null,
    bonus: 'Lembretes automáticos no WhatsApp',
    resumoCurto: 'Banho a cada 15 dias • Renovação automática',
    textoBotao: 'Assinar',
    beneficios: [
      'Banho completo a cada 15 dias',
      'Corte de unhas e limpeza de ouvidos',
      'Lembretes automáticos no WhatsApp',
    ],
  },
  {
    id: 'plano-4',
    nome: '4 banhos / mês',
    nomeCurto: 'Plano 4 Banhos / mês',
    banhosPorMes: 4,
    hidratacoesPorMes: 1,
    descontoLoja: 0.1,
    descontoTaxiDog: 0,
    preco: 260,
    precoAvulso: 340,
    economia: 80,
    precosPorPorte: {
      pequeno: { preco: 175, precoAvulso: 220, economia: 45 },
      medio: { preco: 220, precoAvulso: 280, economia: 60 },
      grande: { preco: 260, precoAvulso: 340, economia: 80 },
    },
    destaque: true,
    selo: 'Mais escolhido',
    bonus: '1 hidratação bônus e 10% na loja',
    resumoCurto: 'Inclui 1 hidratação mensal e 10% na loja • Renovação automática',
    textoBotao: 'Assinar plano',
    beneficios: [
      '1 banho por semana',
      '1 hidratação inclusa por mês',
      'Prioridade na escolha de horários',
      '10% de desconto na loja',
    ],
  },
  {
    id: 'plano-6',
    nome: '6 banhos / mês',
    nomeCurto: 'Plano 6 Banhos / mês',
    banhosPorMes: 6,
    hidratacoesPorMes: 2,
    descontoLoja: 0.1,
    descontoTaxiDog: 0.5,
    preco: 380,
    precoAvulso: 510,
    economia: 130,
    precosPorPorte: {
      pequeno: { preco: 245, precoAvulso: 330, economia: 85 },
      medio: { preco: 310, precoAvulso: 420, economia: 110 },
      grande: { preco: 380, precoAvulso: 510, economia: 130 },
    },
    destaque: false,
    selo: null,
    bonus: '2 hidratações bônus, 50% no Táxi Dog e 10% na loja',
    resumoCurto: 'Inclui 2 hidratações, 50% no Táxi Dog e 10% na loja',
    textoBotao: 'Assinar',
    beneficios: [
      'Até 6 banhos mensais flexíveis',
      '2 hidratações inclusas por mês',
      'Táxi Dog com 50% de desconto',
      '10% de desconto na loja',
    ],
  },
];

export function buscarPlanoPorId(id) {
  return planos.find((p) => p.id === id) ?? null;
}

export function obterValoresPlano(plano, porte = 'medio') {
  if (!plano) return { preco: 0, precoAvulso: 0, economia: 0 };
  return (
    plano.precosPorPorte?.[porte] ?? {
      preco: plano.preco,
      precoAvulso: plano.precoAvulso,
      economia: plano.economia,
    }
  );
}
