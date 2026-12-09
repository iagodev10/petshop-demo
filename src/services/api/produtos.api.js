const BASE_URL = import.meta.env.VITE_API_URL ?? '';

export const produtosApi = {
  async listar() {
    const resposta = await fetch(`${BASE_URL}/produtos`);
    if (!resposta.ok) throw new Error('Erro ao listar produtos');
    return resposta.json();
  },

  async buscar(id) {
    const resposta = await fetch(`${BASE_URL}/produtos/${id}`);
    if (!resposta.ok) throw new Error('Produto não encontrado');
    return resposta.json();
  },
};
