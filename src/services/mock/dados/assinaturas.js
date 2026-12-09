import { diasDepois } from '../utils';

// Dados MOCK das assinaturas de plano mensal. Cada uma pertence a um pet.
// Só o Thor tem plano na demo (2 banhos restantes de 4 no mês).
export const assinaturasSeed = [
  {
    id: 'as-1',
    petId: 'pet-1',
    planoId: 'plano-4',
    plano: 'Plano 4 Banhos / mês',
    porte: 'grande',
    banhosPorMes: 4,
    banhosRestantes: 2,
    hidratacoesPorMes: 1,
    hidratacoesRestantes: 1,
    valorMensal: 260,
    proximaRenovacao: diasDepois(27, 9, 0),
    formaPagamento: 'pix',
    status: 'ativa',
  },
];