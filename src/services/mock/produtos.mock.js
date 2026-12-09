import { delay } from './utils';
import { produtos } from './dados/produtos';

export const produtosMock = {
  async listar() {
    await delay();
    return produtos;
  },

  async buscar(id) {
    await delay();
    const produto = produtos.find((p) => p.id === id);
    if (!produto) throw new Error('Produto não encontrado');
    return produto;
  },
};
