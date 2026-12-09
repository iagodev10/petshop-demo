import { delay, lerLista } from './utils';
import { agendamentosSeed } from './dados/agendamentos';

const CHAVE = 'petshop:agendamentos';

// Usado também pelo mock de pets, para calcular o "próximo agendamento"
export const lerAgendamentos = () => lerLista(CHAVE, agendamentosSeed);

// Mesmo formato do serviço real (services/api/agendamentos.api.js)
export const agendamentosMock = {
  // Só os horários ocupados (data/hora), sem dados de outros clientes
  async horariosOcupados() {
    await delay();
    return lerAgendamentos()
      .filter((a) => a.status !== 'cancelado')
      .map((a) => a.inicio);
  },
};