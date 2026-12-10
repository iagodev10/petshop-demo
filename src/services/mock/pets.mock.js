import { tutorDemo } from '../../config/demo';
import { cancelarAgendamentosDoPet, lerAgendamentos } from './agendamentos.mock';
import { cancelarAssinaturasDoPet } from './assinaturas.mock';
import { petsSeed } from './dados/pets';
import { salvarTutor } from './tutor.mock';
import { delay, lerLista, salvarLista } from './utils';

const CHAVE = 'petshop:pets';

// O "próximo agendamento" não é guardado no pet: é CALCULADO a partir dos agendamentos.
// O back-end real fará o mesmo e já devolverá o campo pronto.
function comProximoAgendamento(pet) {
  const agora = new Date();
  const futuros = lerAgendamentos()
    .filter(
      (a) =>
        a.petId === pet.id &&
        (a.status === 'em_atendimento' ||
          (a.status === 'confirmado' && new Date(a.inicio) > agora))
    )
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

    if (dados.tutorNome || dados.tutorTelefone) {
      salvarTutor({ nome: dados.tutorNome, telefone: dados.tutorTelefone });
    }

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

  async atualizar(id, dados) {
    await delay();
    const lista = lerLista(CHAVE, petsSeed);
    const existente = lista.find((p) => p.id === id);
    if (!existente) throw new Error('Pet não encontrado');

    if (dados.tutorNome || dados.tutorTelefone) {
      salvarTutor({ nome: dados.tutorNome, telefone: dados.tutorTelefone });
    }

    const atualizado = {
      ...existente,
      nome: dados.nome ?? existente.nome,
      especie: dados.especie ?? existente.especie,
      raca: dados.raca ?? existente.raca,
      porte: dados.porte ?? existente.porte,
      idade: dados.idade !== undefined ? dados.idade : existente.idade,
      observacoes: dados.observacoes !== undefined ? dados.observacoes : existente.observacoes,
      foto: dados.foto !== undefined ? dados.foto : existente.foto,
    };

    salvarLista(
      CHAVE,
      lista.map((p) => (p.id === id ? atualizado : p))
    );
    return comProximoAgendamento(atualizado);
  },

  async excluir(id) {
    await delay();
    const lista = lerLista(CHAVE, petsSeed);
    const existe = lista.some((p) => p.id === id);
    if (!existe) throw new Error('Pet não encontrado');

    cancelarAgendamentosDoPet(id);
    cancelarAssinaturasDoPet(id);
    salvarLista(
      CHAVE,
      lista.filter((p) => p.id !== id)
    );
    return { id };
  },
};