import { precos } from './precos';

// Catálogo de serviços. Usado na Home e na tela de agendamento.
// nome/descricao = textos da Home; nomeAgenda/descricaoAgenda = textos da agenda.
export const servicos = [
  {
    id: 'banho',
    icone: 'shower',
    nome: 'Banho Completo',
    descricao: 'Shampoo hipoalergênico, secagem silenciosa e corte de unhas.',
    nomeAgenda: 'Banho Completo',
    descricaoAgenda: 'Shampoo hipoalergênico, secagem, limpeza de ouvidos e unhas.',
    precoInicial: precos.banho.pequeno,
    imagem: '/image/servicos/banho.jpg',
    alt: 'Banho completo',
  },
  {
    id: 'tosa',
    icone: 'content_cut',
    nome: 'Tosa',
    descricao: 'Tosa higiênica, na máquina ou acabamento artesanal na tesoura.',
    nomeAgenda: 'Tosa',
    descricaoAgenda: 'Tosa higiênica ou completa na tesoura/máquina.',
    precoInicial: precos.tosa.pequeno,
    imagem: '/image/servicos/tosa.jpg',
    alt: 'Tosa na tesoura e higiênica',
  },
  {
    id: 'hidratacao',
    icone: 'spa',
    nome: 'Hidratação',
    descricao: 'Máscara botânica que devolve brilho e maciez sem nós.',
    nomeAgenda: 'Hidratação Profunda',
    descricaoAgenda: 'Máscara nutritiva de aveia e camomila para pelos macios.',
    precoInicial: precos.hidratacao.pequeno,
    imagem: '/image/servicos/hidratacao.jpg',
    alt: 'Hidratação profunda',
  },
  {
    id: 'taxi_dog',
    icone: 'local_taxi',
    nome: 'Táxi Dog',
    descricao: 'Transporte climatizado com caixa higienizada e cinto pet.',
    nomeAgenda: 'Táxi Dog (Ida e Volta)',
    descricaoAgenda: 'Busca e entrega em domicílio na região de Pinheiros.',
    precoInicial: precos.taxi_dog.pequeno,
    imagem: '/image/servicos/taxi-dog.jpg',
    alt: 'Táxi dog seguro',
  },
];