const BASE_URL = import.meta.env.VITE_API_URL ?? '';

// Mesmo formato do mock (services/mock/agendamentos.mock.js)
export const agendamentosApi = {
  // Devolve só os horários ocupados (lista de datas ISO), sem dados de outros clientes
  async horariosOcupados(ignorarId = null) {
    const query = ignorarId ? `?ignorar=${encodeURIComponent(ignorarId)}` : '';
    const resposta = await fetch(`${BASE_URL}/agenda/ocupados${query}`);
    if (!resposta.ok) throw new Error('Erro ao buscar horários');
    return resposta.json();
  },

  async buscar(id) {
    const resposta = await fetch(`${BASE_URL}/agendamentos/${id}`);
    if (!resposta.ok) throw new Error('Agendamento não encontrado');
    return resposta.json();
  },

  async criar(dados) {
    const resposta = await fetch(`${BASE_URL}/agendamentos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    if (resposta.status === 409) throw new Error('Horário indisponível');
    if (!resposta.ok) throw new Error('Erro ao criar agendamento');
    return resposta.json();
  },

  async remarcar(idAnterior, dados) {
    const resposta = await fetch(`${BASE_URL}/agendamentos/${idAnterior}/remarcar`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    if (resposta.status === 409) throw new Error('Horário indisponível');
    if (!resposta.ok) throw new Error('Erro ao remarcar agendamento');
    return resposta.json();
  },

  async listar() {
    const resposta = await fetch(`${BASE_URL}/agendamentos`);
    if (!resposta.ok) throw new Error('Erro ao listar agendamentos');
    return resposta.json();
  },

  async cancelar(id) {
    const resposta = await fetch(`${BASE_URL}/agendamentos/${id}/cancelar`, {
      method: 'PATCH',
    });
    if (!resposta.ok) throw new Error('Erro ao cancelar agendamento');
    return resposta.json();
  },
};