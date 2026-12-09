import { delay, lerLista, salvarLista } from './utils';
import { agendamentosSeed } from './dados/agendamentos';
import { consumirBanho, devolverBanho } from './assinaturas.mock';
import { agenda } from '../../config/agenda';
import { tutorDemo } from '../../config/demo';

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

  async buscar(id) {
    await delay();
    const agendamento = lerAgendamentos().find(
      (a) => a.id === id && a.tutorId === tutorDemo.id
    );
    if (!agendamento) throw new Error('Agendamento não encontrado');
    return agendamento;
  },

  // dados: { petId, servicos, inicio, total, usouPlano, valorAPagar }
  async criar(dados) {
    await delay();
    const lista = lerAgendamentos();

    // Confere de novo se o horário continua livre (outra pessoa pode ter pego antes)
    const alvo = new Date(dados.inicio).getTime();
    const ocupados = lista.filter(
      (a) => a.status !== 'cancelado' && new Date(a.inicio).getTime() === alvo
    ).length;
    if (ocupados >= agenda.vagasPorHorario) throw new Error('Horário indisponível');

    const novo = {
      id: `ag-${Date.now()}`,
      tutorId: tutorDemo.id,
      status: 'confirmado',
      ...dados,
    };

    salvarLista(CHAVE, [...lista, novo]);
    if (dados.usouPlano) consumirBanho(dados.petId);
    return novo;
  },

  async listar() {
    await delay();
    return lerAgendamentos().filter((a) => a.tutorId === tutorDemo.id);
  },

  async cancelar(id) {
    await delay();
    const lista = lerAgendamentos();
    const alvo = lista.find((a) => a.id === id && a.tutorId === tutorDemo.id);
    if (!alvo) throw new Error('Agendamento não encontrado');
    if (alvo.status === 'cancelado') return alvo;

    const atualizado = { ...alvo, status: 'cancelado' };
    salvarLista(
      CHAVE,
      lista.map((a) => (a.id === id ? atualizado : a))
    );

    if (alvo.usouPlano) devolverBanho(alvo.petId);
    return atualizado;
  },
};