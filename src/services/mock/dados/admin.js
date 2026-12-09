// Dados MOCK exclusivos da visão do dono (Painel e Agenda do dia).
// Em produção, viriam consolidados dos endpoints /admin/painel e /admin/agenda.

export const kpisBaseAdmin = {
  receitaPlanos: 12480,
  variacaoReceita: '+18% vs. mês anterior',
  assinantesAtivos: 48,
  retencao: 'Taxa de retenção 94%',
  banhosMes: 186,
};

// Agenda ilustrativa de hoje com clientes variados do pet shop
export const agendaHojeDemo = [
  {
    id: 'adm-1',
    horario: '08:00',
    petNome: 'Nina',
    raca: 'Poodle',
    porte: 'Porte Pequeno',
    servicos: 'Banho + Hidratação',
    tutorNome: 'Ana Paula',
    plano: false,
    status: 'concluido',
  },
  {
    id: 'adm-2',
    horario: '09:00',
    petNome: 'Bob',
    raca: 'Bulldog Francês',
    porte: 'Porte Médio',
    servicos: 'Banho + Tosa Higiênica',
    tutorNome: 'Carlos Mendes',
    plano: false,
    status: 'em_atendimento',
  },
  {
    id: 'adm-3',
    horario: '10:30',
    petNome: 'Amora',
    raca: 'Spitz Alemão',
    porte: 'Porte Pequeno',
    servicos: 'Banho Hipoalergênico',
    tutorNome: 'Juliana Costa',
    plano: true,
    status: 'confirmado',
  },
  {
    id: 'adm-4',
    horario: '14:30',
    petNome: 'Max',
    raca: 'Labrador',
    porte: 'Porte Grande',
    servicos: 'Banho + Hidratação',
    tutorNome: 'Rafael Oliveira',
    plano: true,
    status: 'confirmado',
  },
];

// Outros clientes para preencher os horários de demonstração dos próximos dias
export const clientesOutrosDemo = [
  { petNome: 'Bidu', raca: 'Schnauzer', porte: 'Porte Médio', tutorNome: 'Carlos Mendes' },
  { petNome: 'Amora', raca: 'Spitz Alemão', porte: 'Porte Pequeno', tutorNome: 'Juliana Costa' },
  { petNome: 'Max', raca: 'Labrador', porte: 'Porte Grande', tutorNome: 'Rafael Oliveira' },
  { petNome: 'Cacau', raca: 'Dachshund', porte: 'Porte Pequeno', tutorNome: 'Fernanda Lima' },
  { petNome: 'Zeca', raca: 'Vira-lata SRD', porte: 'Porte Médio', tutorNome: 'Bruno Alves' },
];

export const lembreteExtraDemo = {
  id: 'lem-bidu',
  petId: null,
  petNome: 'Bidu',
  tutorNome: 'Carlos Mendes',
  diasTexto: '21 dias sem banho',
  destaque: false,
};
