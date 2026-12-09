import { buscarPlanoPorId } from '../../config/planos';
import { delay, diasDepois, lerLista, salvarLista } from './utils';
import { assinaturasSeed } from './dados/assinaturas';

const CHAVE = 'petshop:assinaturas';

// Gasta 1 banho do plano. Usado pelo mock de agendamentos ao confirmar.
// No sistema real, o back-end faz isso junto com a criação do agendamento.
export function consumirBanho(petId) {
  const lista = lerLista(CHAVE, assinaturasSeed).map((a) =>
    a.petId === petId && a.status === 'ativa'
      ? { ...a, banhosRestantes: Math.max(0, a.banhosRestantes - 1) }
      : a
  );
  salvarLista(CHAVE, lista);
}

// Devolve 1 banho ao plano. Usado pelo mock de agendamentos ao cancelar.
export function devolverBanho(petId) {
  const lista = lerLista(CHAVE, assinaturasSeed).map((a) =>
    a.petId === petId && a.status === 'ativa'
      ? { ...a, banhosRestantes: a.banhosRestantes + 1 }
      : a
  );
  salvarLista(CHAVE, lista);
}

// Mesmo formato do serviço real (services/api/assinaturas.api.js)
export const assinaturasMock = {
  // Devolve a assinatura ativa do pet, ou null se ele não tem plano
  async buscarDoPet(petId) {
    await delay();
    return (
      lerLista(CHAVE, assinaturasSeed).find((a) => a.petId === petId && a.status === 'ativa') ??
      null
    );
  },

  async listarAtivas() {
    await delay();
    return lerLista(CHAVE, assinaturasSeed).filter((a) => a.status === 'ativa');
  },

  async buscar(id) {
    await delay();
    const assinatura = lerLista(CHAVE, assinaturasSeed).find((a) => a.id === id);
    if (!assinatura) throw new Error('Assinatura não encontrada');
    return assinatura;
  },

  async assinar({ petId, planoId, formaPagamento }) {
    await delay();
    const plano = buscarPlanoPorId(planoId);
    if (!plano) throw new Error('Plano inválido');

    // Se o pet já tinha assinatura ativa, encerra a antiga antes de ativar a nova
    const lista = lerLista(CHAVE, assinaturasSeed).map((a) =>
      a.petId === petId && a.status === 'ativa' ? { ...a, status: 'cancelada' } : a
    );

    const nova = {
      id: `as-${Date.now()}`,
      petId,
      planoId: plano.id,
      plano: plano.nomeCurto,
      banhosPorMes: plano.banhosPorMes,
      banhosRestantes: plano.banhosPorMes,
      valorMensal: plano.preco,
      proximaRenovacao: diasDepois(30, 9, 0),
      formaPagamento,
      status: 'ativa',
    };

    salvarLista(CHAVE, [...lista, nova]);
    return nova;
  },

  async cancelar(id) {
    await delay();
    const lista = lerLista(CHAVE, assinaturasSeed);
    const alvo = lista.find((a) => a.id === id);
    if (!alvo) throw new Error('Assinatura não encontrada');

    const atualizada = { ...alvo, status: 'cancelada' };
    salvarLista(
      CHAVE,
      lista.map((a) => (a.id === id ? atualizada : a))
    );
    return atualizada;
  },
};