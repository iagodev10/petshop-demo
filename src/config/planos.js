// Catálogo dos planos mensais. Para ajustar preços ou benefícios, edite só este arquivo.
export const planos = [
  {
    id: 'plano-2',
    nome: '2 banhos / mês',
    nomeCurto: 'Plano 2 Banhos / mês',
    banhosPorMes: 2,
    preco: 140,
    precoAvulso: 170,
    economia: 30,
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
    preco: 260,
    precoAvulso: 340,
    economia: 80,
    destaque: true,
    selo: 'Mais escolhido',
    bonus: '1 hidratação bônus disponível',
    resumoCurto: 'Inclui 1 hidratação mensal • Renovação automática',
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
    preco: 380,
    precoAvulso: 510,
    economia: 130,
    destaque: false,
    selo: null,
    bonus: '2 hidratações bônus disponíveis',
    resumoCurto: 'Inclui 2 hidratações mensais • Renovação automática',
    textoBotao: 'Assinar',
    beneficios: [
      'Até 6 banhos mensais flexíveis',
      '2 hidratações inclusas por mês',
      'Táxi Dog com 50% de desconto',
    ],
  },
];

export function buscarPlanoPorId(id) {
  return planos.find((p) => p.id === id) ?? null;
}
