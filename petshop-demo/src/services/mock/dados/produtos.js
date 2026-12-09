// Dados MOCK dos produtos. Quando houver back-end, virá de GET /produtos.
// O preço é guardado como NÚMERO (149.9), nunca como texto: facilita somar o carrinho.
export const produtos = [
    {
      id: 'p1',
      nome: 'Ração Natural',
      categoria: 'racao',
      preco: 149.9,
      imagem: '/imagens/produtos/racao-natural.jpg',
      alt: 'Ração Natural',
    },
    {
      id: 'p2',
      nome: 'Shampoo Aveia',
      categoria: 'higiene',
      preco: 64,
      imagem: '/imagens/produtos/shampoo-aveia.jpg',
      alt: 'Shampoo Aveia',
    },
  ];