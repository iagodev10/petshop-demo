import { delay, lerLista, salvarLista } from './utils';
import { petsSeed } from './dados/pets';
import { tutorDemo } from '../../config/demo';

const CHAVE = 'petshop:pets';

// Mesmo formato do serviço real (services/api/pets.api.js)
export const petsMock = {
  async listar() {
    await delay();
    return lerLista(CHAVE, petsSeed);
  },

  async buscar(id) {
    await delay();
    const pet = lerLista(CHAVE, petsSeed).find((p) => p.id === id);
    if (!pet) throw new Error('Pet não encontrado');
    return pet;
  },

  async criar(dados) {
    await delay();
    const lista = lerLista(CHAVE, petsSeed);

    // Os dados do tutor (nome e telefone) chegam em "dados", mas o mock não os grava:
    // no sistema real, o back-end atualiza o tutor logado.
    const novo = {
      id: `pet-${Date.now()}`,
      tutorId: tutorDemo.id,
      nome: dados.nome,
      especie: dados.especie,
      raca: dados.raca,
      porte: dados.porte,
      idade: dados.idade,
      observacoes: dados.observacoes,
      foto: dados.foto,
      ultimoBanho: null,
      proximoAgendamento: null,
    };

    salvarLista(CHAVE, [...lista, novo]);
    return novo;
  },
};