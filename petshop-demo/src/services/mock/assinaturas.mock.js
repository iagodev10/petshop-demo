import { delay, lerLista, salvarLista } from './utils';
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
};