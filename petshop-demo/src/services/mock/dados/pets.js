import { diasAtras, diasDepois } from '../utils';

// Dados MOCK dos pets (lista inicial da demo).
// ultimoBanho e proximoAgendamento estão no pet SÓ POR ENQUANTO.
// Quando existir a tela de agenda, eles passam a ser calculados a partir dos agendamentos.
export const petsSeed = [
  {
    id: 'pet-1',
    tutorId: 'tutor-1',
    nome: 'Thor',
    especie: 'cao',
    raca: 'Golden Retriever',
    porte: 'grande',
    idade: 3,
    observacoes: '',
    foto: '/image/galeria/thor.jpg',
    ultimoBanho: diasAtras(25),
    proximoAgendamento: null,
  },
  {
    id: 'pet-2',
    tutorId: 'tutor-1',
    nome: 'Mel',
    especie: 'cao',
    raca: 'Shih-tzu',
    porte: 'pequeno',
    idade: 4,
    observacoes: '',
    foto: '/image/galeria/mel.jpg',
    ultimoBanho: diasAtras(10),
    proximoAgendamento: diasDepois(3, 14),
  },
  {
    id: 'pet-3',
    tutorId: 'tutor-1',
    nome: 'Luna',
    especie: 'gato',
    raca: 'Gata SRD',
    porte: 'pequeno',
    idade: 2,
    observacoes: '',
    foto: '/image/galeria/luna.jpg',
    ultimoBanho: null,
    proximoAgendamento: null,
  },
];