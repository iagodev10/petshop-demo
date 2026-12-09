const BASE_URL = import.meta.env.VITE_API_URL ?? '';

// Mesmo formato do mock (services/mock/assinaturas.mock.js)
export const assinaturasApi = {
  async buscarDoPet(petId) {
    const resposta = await fetch(`${BASE_URL}/pets/${petId}/assinatura`);
    if (resposta.status === 404) return null;
    if (!resposta.ok) throw new Error('Erro ao buscar o plano');
    return resposta.json();
  },

  async listarAtivas() {
    const resposta = await fetch(`${BASE_URL}/assinaturas`);
    if (!resposta.ok) throw new Error('Erro ao listar assinaturas');
    return resposta.json();
  },

  async buscar(id) {
    const resposta = await fetch(`${BASE_URL}/assinaturas/${id}`);
    if (!resposta.ok) throw new Error('Assinatura não encontrada');
    return resposta.json();
  },

  async assinar(dados) {
    const resposta = await fetch(`${BASE_URL}/assinaturas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    if (!resposta.ok) throw new Error('Erro ao assinar plano');
    return resposta.json();
  },

  async cancelar(id) {
    const resposta = await fetch(`${BASE_URL}/assinaturas/${id}/cancelar`, {
      method: 'PATCH',
    });
    if (!resposta.ok) throw new Error('Erro ao cancelar assinatura');
    return resposta.json();
  },
};