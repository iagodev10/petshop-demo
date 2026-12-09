const BASE_URL = import.meta.env.VITE_API_URL ?? '';

// Mesmo formato do mock (services/mock/assinaturas.mock.js)
export const assinaturasApi = {
  async buscarDoPet(petId) {
    const resposta = await fetch(`${BASE_URL}/pets/${petId}/assinatura`);
    if (resposta.status === 404) return null;
    if (!resposta.ok) throw new Error('Erro ao buscar o plano');
    return resposta.json();
  },
};