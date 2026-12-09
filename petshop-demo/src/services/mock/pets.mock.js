import { delay, lerLista } from './utils';
import { petsSeed } from './dados/pets';

const CHAVE = 'petshop:pets';

// Mesmo formato do serviço real (services/api/pets.api.js)
export const petsMock = {
  async listar() {
    await delay();
    return lerLista(CHAVE, petsSeed);
  },
};