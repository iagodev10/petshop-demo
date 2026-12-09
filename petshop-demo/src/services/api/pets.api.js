const BASE_URL = import.meta.env.VITE_API_URL ?? '';

// Mesmo formato do mock (services/mock/pets.mock.js)
export const petsApi = {
  async listar() {
    const resposta = await fetch(`${BASE_URL}/pets`);
    if (!resposta.ok) throw new Error('Erro ao listar pets');
    return resposta.json();
  },
};