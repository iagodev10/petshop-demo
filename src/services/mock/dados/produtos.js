// Dados MOCK dos produtos. Quando houver back-end, virá de GET /produtos.
// O preço é guardado como NÚMERO (149.9), nunca como texto: facilita somar o carrinho.
export const produtos = [
  {
    id: 'p1',
    nome: 'Ração Natural Adulto 3kg',
    categoria: 'racao',
    categoriaLabel: 'Ração',
    tamanho: '3 kg',
    preco: 149.9,
    imagem: '/image/produtos/racao-natural.jpg',
    alt: 'Ração Natural Adulto',
    descricao:
      'Receita super premium com proteínas selecionadas, aveia e prebióticos naturais para digestão equilibrada e pelagem brilhante.',
  },
  {
    id: 'p2',
    nome: 'Shampoo Botânico Aveia',
    categoria: 'higiene',
    categoriaLabel: 'Higiene',
    tamanho: '500 ml',
    preco: 64,
    imagem: '/image/produtos/shampoo-aveia.jpg',
    alt: 'Shampoo Botânico Aveia',
    descricao:
      'Fórmula 100% vegana, sem parabenos e com pH balanceado para peles sensíveis de cães e gatos. O mesmo shampoo utilizado nos banhos da petshop.',
  },
  {
    id: 'p3',
    nome: 'Coleira & Guia Floresta',
    categoria: 'acessorios',
    categoriaLabel: 'Acessórios',
    tamanho: 'Ajustável P/M/G',
    preco: 89,
    imagem: null,
    icone: 'pets',
    alt: 'Coleira e Guia Floresta',
    descricao:
      'Conjunto de coleira e guia em nylon macio de alta resistência, com fecho de engate rápido e argola em aço escovado.',
  },
  {
    id: 'p4',
    nome: 'Corda & Mordedor Natural',
    categoria: 'brinquedos',
    categoriaLabel: 'Brinquedos',
    tamanho: 'Tamanho único',
    preco: 49.9,
    imagem: null,
    icone: 'sports_baseball',
    alt: 'Corda e Mordedor Natural',
    descricao:
      'Brinquedo trançado em algodão natural que ajuda a entreter e auxilia na limpeza mecânica dos dentes durante a brincadeira.',
  },
];