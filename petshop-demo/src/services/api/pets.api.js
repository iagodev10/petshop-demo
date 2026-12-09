const BASE_URL = import.meta.env.VITE_API_URL ?? '';

// Mesmo formato do mock (services/mock/pets.mock.js)
export const petsApi = {
  async listar() {
    const resposta = await fetch(`${BASE_URL}/pets`);
    if (!resposta.ok) throw new Error('Erro ao listar pets');
    return resposta.json();
  },

  async criar(dados) {
    const resposta = await fetch(`${BASE_URL}/pets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    if (!resposta.ok) throw new Error('Erro ao cadastrar pet');
    return resposta.json();
  },

  async buscar(id) {
    const resposta = await fetch(`${BASE_URL}/pets/${id}`);
    if (!resposta.ok) throw new Error('Pet não encontrado');
    return resposta.json();
  },
};