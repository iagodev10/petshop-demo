const BASE_URL = import.meta.env.VITE_API_URL ?? '';

// Mesmo formato do mock (services/mock/admin.mock.js)
export const adminApi = {
  async obterPainel() {
    const resposta = await fetch(`${BASE_URL}/admin/painel`);
    if (!resposta.ok) throw new Error('Erro ao carregar painel administrativo');
    return resposta.json();
  },

  async listarAgendaDia(dataIso) {
    const resposta = await fetch(
      `${BASE_URL}/admin/agenda?data=${encodeURIComponent(dataIso)}`
    );
    if (!resposta.ok) throw new Error('Erro ao carregar agenda do dia');
    return resposta.json();
  },

  async atualizarStatusAtendimento(id, status) {
    const resposta = await fetch(`${BASE_URL}/admin/agendamentos/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (!resposta.ok) throw new Error('Erro ao atualizar status do atendimento');
    return resposta.json();
  },
};
