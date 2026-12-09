import { tutorDemo } from '../../config/demo';
import { delay } from './utils';

const CHAVE_TUTOR = 'petshop:tutor';

export function lerTutor() {
  try {
    const salvo = localStorage.getItem(CHAVE_TUTOR);
    if (salvo) {
      const dados = JSON.parse(salvo);
      return {
        ...tutorDemo,
        ...dados,
        nome: dados?.nome?.trim() || tutorDemo.nome,
        telefone: dados?.telefone?.trim() || tutorDemo.telefone,
      };
    }
  } catch {
    // Se o storage estiver indisponível ou corrompido, usa o padrão da demo
  }
  return { ...tutorDemo };
}

export function salvarTutor({ nome, telefone }) {
  const atual = lerTutor();
  const proximo = {
    ...atual,
    nome: nome?.trim() || atual.nome,
    telefone: telefone?.trim() || atual.telefone,
  };
  try {
    localStorage.setItem(CHAVE_TUTOR, JSON.stringify(proximo));
  } catch {
    // Ignora falha de escrita em modo privado restrito
  }
  return proximo;
}

export const tutorMock = {
  async obter() {
    await delay(100);
    return lerTutor();
  },

  async atualizar(dados) {
    await delay(150);
    return salvarTutor(dados);
  },
};
