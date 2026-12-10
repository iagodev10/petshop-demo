import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const CHAVE = 'petshop:agendamento-em-andamento';

// O "rascunho" do agendamento que a pessoa está montando
const vazio = { petId: null, servicos: [], data: null, hora: null, remarcarDeId: null };

const Contexto = createContext(null);

function lerRascunhoSalvo() {
  try {
    return { ...vazio, ...JSON.parse(localStorage.getItem(CHAVE)) };
  } catch {
    return vazio;
  }
}

export function AgendamentoProvider({ children }) {
  const [rascunho, setRascunho] = useState(lerRascunhoSalvo);

  // Toda vez que o rascunho muda, guarda no localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(rascunho));
    } catch {
      // ignora erro de quota/acesso ao localStorage
    }
  }, [rascunho]);

  // atualizar({ petId: 'pet-1' }) muda só esse campo e mantém os outros
  const atualizar = useCallback(
    (parcial) => setRascunho((atual) => ({ ...atual, ...parcial })),
    []
  );

  const limpar = useCallback(() => setRascunho(vazio), []);

  return (
    <Contexto.Provider value={{ rascunho, atualizar, limpar }}>{children}</Contexto.Provider>
  );
}

// Hook para as telas usarem: const { rascunho, atualizar } = useAgendamento();
// eslint-disable-next-line react-refresh/only-export-components
export function useAgendamento() {
  const contexto = useContext(Contexto);
  if (!contexto) {
    throw new Error('useAgendamento precisa estar dentro do AgendamentoProvider');
  }
  return contexto;
}