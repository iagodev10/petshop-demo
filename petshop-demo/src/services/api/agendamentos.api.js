const BASE_URL = import.meta.env.VITE_API_URL ?? '';

// Mesmo formato do mock (services/mock/agendamentos.mock.js)
export const agendamentosApi = {
  // Devolve só os horários ocupados (lista de datas ISO), sem dados de outros clientes
  async horariosOcupados() {
    const resposta = await fetch(`${BASE_URL}/agenda/ocupados`);
    if (!resposta.ok) throw new Error('Erro ao buscar horários');
    return resposta.json();
  },
};