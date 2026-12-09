import { diasAtras } from '../utils';

// Dados MOCK dos pets (lista inicial da demo).
// ultimoBanho vem do histórico anterior ao sistema. O próximo agendamento NÃO fica aqui:
// é calculado a partir dos agendamentos (veja pets.mock.js).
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
  },
];