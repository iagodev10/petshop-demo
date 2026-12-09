import { delay, lerLista, salvarLista } from './utils';
import { petsSeed } from './dados/pets';
import { lerAgendamentos } from './agendamentos.mock';
import { tutorDemo } from '../../config/demo';

const CHAVE = 'petshop:pets';

// O "próximo agendamento" não é guardado no pet: é CALCULADO a partir dos agendamentos.
// O back-end real fará o mesmo e já devolverá o campo pronto.
function comProximoAgendamento(pet) {
  const agora = new Date();
  const futuros = lerAgendamentos()
    .filter((a) => a.petId === pet.id && a.status === 'confirmado' && new Date(a.inicio) > agora)
    .sort((a, b) => new Date(a.inicio) - new Date(b.inicio));

  return { ...pet, proximoAgendamento: futuros[0]?.inicio ?? null };
}

// Mesmo formato do serviço real (services/api/pets.api.js)
export const petsMock = {
  async listar() {
    await delay();
    return lerLista(CHAVE, petsSeed).map(comProximoAgendamento);
  },

  async buscar(id) {
    await delay();
    const pet = lerLista(CHAVE, petsSeed).find((p) => p.id === id);
    if (!pet) throw new Error('Pet não encontrado');
    return comProximoAgendamento(pet);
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
    };

    salvarLista(CHAVE, [...lista, novo]);
    return comProximoAgendamento(novo);
  },
};