import { delay } from './utils';
import { galeria } from './dados/galeria';

export const galeriaMock = {
  async listar() {
    await delay();
    return galeria;
  },
};
