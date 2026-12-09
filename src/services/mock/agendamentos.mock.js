import { agenda } from '../../config/agenda';
import { tutorDemo } from '../../config/demo';
import { agendaHojeDemo } from './dados/admin';
import { agendamentosSeed } from './dados/agendamentos';
import { consumirBeneficiosPlano, devolverBeneficiosPlano } from './assinaturas.mock';
import { delay, diasDepois, lerLista, salvarLista } from './utils';

const CHAVE = 'petshop:agendamentos';

// Usado também pelo mock de pets, para calcular o "próximo agendamento"
export const lerAgendamentos = () => lerLista(CHAVE, agendamentosSeed);

function horariosHojeDemoIso() {
  return agendaHojeDemo
    .filter((item) => item.status !== 'cancelado')
    .map((item) => {
      const [h, m] = item.horario.split(':').map(Number);
      return diasDepois(0, h, m);
    });
}

function contarOcupadosNoHorario(lista, inicioIso, ignorarId = null) {
  const alvo = new Date(inicioIso).getTime();
  const nosAgendamentos = lista.filter(
    (a) =>
      a.id !== ignorarId &&
      a.status !== 'cancelado' &&
      new Date(a.inicio).getTime() === alvo
  ).length;
  const naAgendaHoje = horariosHojeDemoIso().filter(
    (iso) => new Date(iso).getTime() === alvo
  ).length;
  return nosAgendamentos + naAgendaHoje;
}

export function cancelarAgendamentosDoPet(petId) {
  const agora = Date.now();
  const lista = lerAgendamentos();
  const atualizada = lista.map((a) => {
    if (a.petId !== petId || a.status !== 'confirmado') return a;
    if (new Date(a.inicio).getTime() < agora) return a;
    return { ...a, status: 'cancelado' };
  });
  salvarLista(CHAVE, atualizada);
}

// Mesmo formato do serviço real (services/api/agendamentos.api.js)
export const agendamentosMock = {
  // Só os horários ocupados (data/hora), sem dados de outros clientes
  async horariosOcupados(ignorarId = null) {
    await delay();
    const dosAgendamentos = lerAgendamentos()
      .filter((a) => a.id !== ignorarId && a.status !== 'cancelado')
      .map((a) => a.inicio);
    return [...dosAgendamentos, ...horariosHojeDemoIso()];
  },

  async buscar(id) {
    await delay();
    const agendamento = lerAgendamentos().find(
      (a) => a.id === id && a.tutorId === tutorDemo.id
    );
    if (!agendamento) throw new Error('Agendamento não encontrado');
    return agendamento;
  },

  // dados: { petId, servicos, inicio, total, usouPlano, usouHidratacaoPlano, valorAPagar }
  async criar(dados) {
    await delay();
    const lista = lerAgendamentos();

    // Confere de novo se o horário continua livre (outra pessoa pode ter pego antes)
    if (contarOcupadosNoHorario(lista, dados.inicio) >= agenda.vagasPorHorario) {
      throw new Error('Horário indisponível');
    }

    const novo = {
      id: `ag-${Date.now()}`,
      tutorId: tutorDemo.id,
      status: 'confirmado',
      ...dados,
    };

    salvarLista(CHAVE, [...lista, novo]);
    if (dados.usouPlano || dados.usouHidratacaoPlano) {
      consumirBeneficiosPlano(dados.petId, {
        banho: !!dados.usouPlano,
        hidratacao: !!dados.usouHidratacaoPlano,
      });
    }
    return novo;
  },

  async remarcar(idAnterior, dados) {
    await delay();
    const lista = lerAgendamentos();
    const anterior = lista.find((a) => a.id === idAnterior && a.tutorId === tutorDemo.id);
    if (!anterior || anterior.status === 'cancelado') {
      throw new Error('Agendamento original não encontrado');
    }

    if (contarOcupadosNoHorario(lista, dados.inicio, idAnterior) >= agenda.vagasPorHorario) {
      throw new Error('Horário indisponível');
    }

    if (anterior.usouPlano || anterior.usouHidratacaoPlano) {
      devolverBeneficiosPlano(anterior.petId, {
        banho: !!anterior.usouPlano,
        hidratacao: !!anterior.usouHidratacaoPlano,
      });
    }

    const atualizado = {
      ...anterior,
      ...dados,
      id: anterior.id,
      tutorId: tutorDemo.id,
      status: 'confirmado',
      remarcadoEm: new Date().toISOString(),
    };

    salvarLista(
      CHAVE,
      lista.map((a) => (a.id === idAnterior ? atualizado : a))
    );

    if (atualizado.usouPlano || atualizado.usouHidratacaoPlano) {
      consumirBeneficiosPlano(atualizado.petId, {
        banho: !!atualizado.usouPlano,
        hidratacao: !!atualizado.usouHidratacaoPlano,
      });
    }

    return atualizado;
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

    if (alvo.usouPlano || alvo.usouHidratacaoPlano) {
      devolverBeneficiosPlano(alvo.petId, {
        banho: !!alvo.usouPlano,
        hidratacao: !!alvo.usouHidratacaoPlano,
      });
    }
    return atualizado;
  },
};