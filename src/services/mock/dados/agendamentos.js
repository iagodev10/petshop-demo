import { agenda } from '../../../config/agenda';
import { diasAtras, diasDepois } from '../utils';

// Converte (dias à frente, '14:30') em uma data ISO
const emHorario = (dias, hora) => {
  const [h, m] = hora.split(':').map(Number);
  return diasDepois(dias, h, m);
};

// Dados MOCK dos agendamentos. Formato de cada um:
// { id, petId, tutorId, servicos: ['banho'], inicio (ISO), total, usouPlano, valorAPagar, status }
// status: 'confirmado' | 'concluido' | 'cancelado'
export const agendamentosSeed = [
  // Agendamento futuro da Mel (cliente da demo)
  {
    id: 'ag-1',
    petId: 'pet-2',
    tutorId: 'tutor-1',
    servicos: ['banho', 'hidratacao'],
    inicio: emHorario(3, '14:30'),
    total: 95,
    usouPlano: false,
    valorAPagar: 95,
    status: 'confirmado',
  },

  // Histórico do tutor da demo (para a aba Histórico já começar com exemplos)
  {
    id: 'ag-hist-1',
    petId: 'pet-1',
    tutorId: 'tutor-1',
    servicos: ['banho'],
    inicio: diasAtras(25),
    total: 85,
    usouPlano: false,
    valorAPagar: 85,
    status: 'concluido',
  },
  {
    id: 'ag-hist-2',
    petId: 'pet-3',
    tutorId: 'tutor-1',
    servicos: ['banho'],
    inicio: diasAtras(33),
    total: 55,
    usouPlano: false,
    valorAPagar: 55,
    status: 'cancelado',
  },

  // Ocupação de OUTROS clientes, para a agenda não parecer vazia na demo.
  // (O dia da semana de cada um varia conforme o dia em que a demo é aberta.)
  ...[
    [1, '09:00'],
    [1, '11:30'],
    [1, '16:00'],
    [2, '10:00'],
    [2, '13:30'],
    [3, '09:00'],
    [3, '17:30'],
    [6, '10:00'],
    [6, '14:30'],
  ].map(([dias, hora], i) => ({
    id: `ag-outro-${i}`,
    petId: null,
    tutorId: 'outro',
    servicos: ['banho'],
    inicio: emHorario(dias, hora),
    total: 0,
    usouPlano: false,
    valorAPagar: 0,
    status: 'confirmado',
  })),

  // Um dia inteiro lotado (daqui a 5 dias), para ver o dia bloqueado no calendário
  ...agenda.horarios.map((hora, i) => ({
    id: `ag-lotado-${i}`,
    petId: null,
    tutorId: 'outro',
    servicos: ['banho'],
    inicio: emHorario(5, hora),
    total: 0,
    usouPlano: false,
    valorAPagar: 0,
    status: 'confirmado',
  })),
];