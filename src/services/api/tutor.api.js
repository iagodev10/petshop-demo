const BASE_URL = import.meta.env.VITE_API_URL ?? '';

// Mesmo formato do mock (services/mock/tutor.mock.js)
export const tutorApi = {
  async obter() {
    const resposta = await fetch(`${BASE_URL}/tutor`);
    if (!resposta.ok) throw new Error('Erro ao carregar dados do tutor');
    return resposta.json();
  },

  async atualizar(dados) {
    const resposta = await fetch(`${BASE_URL}/tutor`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    if (!resposta.ok) throw new Error('Erro ao atualizar dados do tutor');
    return resposta.json();
  },
};
