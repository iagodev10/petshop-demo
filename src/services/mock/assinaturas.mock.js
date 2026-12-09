import { buscarPlanoPorId, obterValoresPlano } from '../../config/planos';
import { petsSeed } from './dados/pets';
import { assinaturasSeed } from './dados/assinaturas';
import { delay, diasDepois, lerLista, salvarLista } from './utils';

const CHAVE = 'petshop:assinaturas';
const CHAVE_PETS = 'petshop:pets';

function normalizarAssinatura(assinatura) {
  if (!assinatura) return null;
  const planoConfig = buscarPlanoPorId(assinatura.planoId);
  const hidratacoesPorMes = assinatura.hidratacoesPorMes ?? planoConfig?.hidratacoesPorMes ?? 0;
  const hidratacoesRestantes =
    assinatura.hidratacoesRestantes !== undefined
      ? assinatura.hidratacoesRestantes
      : hidratacoesPorMes;
  return {
    ...assinatura,
    hidratacoesPorMes,
    hidratacoesRestantes,
  };
}

// Gasta os benefícios do plano ao confirmar um agendamento.
export function consumirBeneficiosPlano(petId, { banho = false, hidratacao = false } = {}) {
  const lista = lerLista(CHAVE, assinaturasSeed).map((item) => {
    const a = normalizarAssinatura(item);
    if (a.petId !== petId || a.status !== 'ativa') return a;
    return {
      ...a,
      banhosRestantes: banho ? Math.max(0, a.banhosRestantes - 1) : a.banhosRestantes,
      hidratacoesRestantes: hidratacao
        ? Math.max(0, a.hidratacoesRestantes - 1)
        : a.hidratacoesRestantes,
    };
  });
  salvarLista(CHAVE, lista);
}

// Devolve os benefícios ao plano ao cancelar ou remarcar um agendamento.
export function devolverBeneficiosPlano(petId, { banho = false, hidratacao = false } = {}) {
  const lista = lerLista(CHAVE, assinaturasSeed).map((item) => {
    const a = normalizarAssinatura(item);
    if (a.petId !== petId || a.status !== 'ativa') return a;
    return {
      ...a,
      banhosRestantes: banho
        ? Math.min(a.banhosPorMes, a.banhosRestantes + 1)
        : a.banhosRestantes,
      hidratacoesRestantes: hidratacao
        ? Math.min(a.hidratacoesPorMes, a.hidratacoesRestantes + 1)
        : a.hidratacoesRestantes,
    };
  });
  salvarLista(CHAVE, lista);
}

export function cancelarAssinaturasDoPet(petId) {
  const lista = lerLista(CHAVE, assinaturasSeed);
  const atualizada = lista.map((a) =>
    a.petId === petId && a.status === 'ativa' ? { ...a, status: 'cancelada' } : a
  );
  salvarLista(CHAVE, atualizada);
}

// Mesmo formato do serviço real (services/api/assinaturas.api.js)
export const assinaturasMock = {
  // Devolve a assinatura ativa do pet, ou null se ele não tem plano
  async buscarDoPet(petId) {
    await delay();
    const encontrada = lerLista(CHAVE, assinaturasSeed).find(
      (a) => a.petId === petId && a.status === 'ativa'
    );
    return normalizarAssinatura(encontrada);
  },

  async listarAtivas() {
    await delay();
    return lerLista(CHAVE, assinaturasSeed)
      .filter((a) => a.status === 'ativa')
      .map(normalizarAssinatura);
  },

  async buscar(id) {
    await delay();
    const assinatura = lerLista(CHAVE, assinaturasSeed).find((a) => a.id === id);
    if (!assinatura) throw new Error('Assinatura não encontrada');
    return normalizarAssinatura(assinatura);
  },

  async assinar({ petId, planoId, formaPagamento }) {
    await delay();
    const plano = buscarPlanoPorId(planoId);
    if (!plano) throw new Error('Plano inválido');

    const pets = lerLista(CHAVE_PETS, petsSeed);
    const pet = pets.find((p) => p.id === petId);
    const porte = pet?.porte ?? 'medio';
    const valores = obterValoresPlano(plano, porte);

    // Se o pet já tinha assinatura ativa, encerra a antiga antes de ativar a nova
    const lista = lerLista(CHAVE, assinaturasSeed).map((a) =>
      a.petId === petId && a.status === 'ativa' ? { ...a, status: 'cancelada' } : a
    );

    const nova = {
      id: `as-${Date.now()}`,
      petId,
      planoId: plano.id,
      plano: plano.nomeCurto,
      porte,
      banhosPorMes: plano.banhosPorMes,
      banhosRestantes: plano.banhosPorMes,
      hidratacoesPorMes: plano.hidratacoesPorMes ?? 0,
      hidratacoesRestantes: plano.hidratacoesPorMes ?? 0,
      valorMensal: valores.preco,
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

    const atualizada = normalizarAssinatura({ ...alvo, status: 'cancelada' });
    salvarLista(
      CHAVE,
      lista.map((a) => (a.id === id ? atualizada : a))
    );
    return atualizada;
  },
};