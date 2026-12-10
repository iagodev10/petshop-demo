import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const CHAVE = 'petshop:pedido-em-andamento';

const estadoVazio = { itens: [], ultimoPedido: null };

const Contexto = createContext(null);

function lerEstadoSalvo() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE));
    if (!salvo || !Array.isArray(salvo.itens)) return estadoVazio;
    return { itens: salvo.itens, ultimoPedido: salvo.ultimoPedido ?? null };
  } catch {
    return estadoVazio;
  }
}

export function PedidoProvider({ children }) {
  const [estado, setEstado] = useState(lerEstadoSalvo);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(estado));
    } catch {
      // Ignora falha de escrita em modo privado
    }
  }, [estado]);

  const adicionar = useCallback((produtoId, quantidade = 1) => {
    setEstado((atual) => {
      const existe = atual.itens.some((item) => item.produtoId === produtoId);
      const itens = existe
        ? atual.itens.map((item) =>
            item.produtoId === produtoId
              ? { ...item, quantidade: item.quantidade + quantidade }
              : item
          )
        : [...atual.itens, { produtoId, quantidade }];
      return { ...atual, itens };
    });
  }, []);

  const alterarQuantidade = useCallback((produtoId, delta) => {
    setEstado((atual) => ({
      ...atual,
      itens: atual.itens
        .map((item) =>
          item.produtoId === produtoId
            ? { ...item, quantidade: item.quantidade + delta }
            : item
        )
        .filter((item) => item.quantidade > 0),
    }));
  }, []);

  const remover = useCallback((produtoId) => {
    setEstado((atual) => ({
      ...atual,
      itens: atual.itens.filter((item) => item.produtoId !== produtoId),
    }));
  }, []);

  // Salva o resumo para a prévia no WhatsApp sem esvaziar o carrinho antes do envio real
  const finalizarPedido = useCallback((resumo) => {
    setEstado((atual) => ({ ...atual, ultimoPedido: resumo }));
  }, []);

  const limparCarrinho = useCallback(() => {
    setEstado((atual) => ({ ...atual, itens: [] }));
  }, []);

  const totalItens = useMemo(
    () => estado.itens.reduce((soma, item) => soma + item.quantidade, 0),
    [estado.itens]
  );

  return (
    <Contexto.Provider
      value={{
        itens: estado.itens,
        ultimoPedido: estado.ultimoPedido,
        totalItens,
        adicionar,
        alterarQuantidade,
        remover,
        finalizarPedido,
        limparCarrinho,
      }}
    >
      {children}
    </Contexto.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePedido() {
  const contexto = useContext(Contexto);
  if (!contexto) {
    throw new Error('usePedido precisa estar dentro do PedidoProvider');
  }
  return contexto;
}
