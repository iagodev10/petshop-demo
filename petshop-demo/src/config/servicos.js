// Catálogo de serviços. Usado na Home e, depois, na tela de agendamento.
// precoInicial é o menor preço (porte pequeno). O preço real por porte virá
// de config/precos.js quando fizermos a agenda.

export const servicos = [
    {
      id: 'banho',
      nome: 'Banho Completo',
      descricao: 'Shampoo hipoalergênico, secagem silenciosa e corte de unhas.',
      precoInicial: 55,
      imagem: '/image/servicos/banho.jpg',
      alt: 'Banho completo',
    },
    {
      id: 'tosa',
      nome: 'Tosa',
      descricao: 'Tosa higiênica, na máquina ou acabamento artesanal na tesoura.',
      precoInicial: 45,
      imagem: '/image/servicos/tosa.jpg',
      alt: 'Tosa na tesoura e higiênica',
    },
    {
      id: 'hidratacao',
      nome: 'Hidratação',
      descricao: 'Máscara botânica que devolve brilho e maciez sem nós.',
      precoInicial: 40,
      imagem: '/image/servicos/hidratacao.jpg',
      alt: 'Hidratação profunda',
    },
    {
      id: 'taxi_dog',
      nome: 'Táxi Dog',
      descricao: 'Transporte climatizado com caixa higienizada e cinto pet.',
      precoInicial: 25,
      imagem: '/image/servicos/taxi-dog.jpg',
      alt: 'Táxi dog seguro',
    },
  ];