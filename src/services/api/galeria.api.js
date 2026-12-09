const BASE_URL = import.meta.env.VITE_API_URL ?? '';

export const galeriaApi = {
  async listar() {
    const resposta = await fetch(`${BASE_URL}/galeria`);
    if (!resposta.ok) throw new Error('Erro ao carregar galeria');
    return resposta.json();
  },
};
