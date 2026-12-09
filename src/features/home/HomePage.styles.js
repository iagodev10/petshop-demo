import styled from 'styled-components';

/* Todas as seções da Home, uma embaixo da outra, com 32px entre elas */
export const Pagina = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.xl};
`;

/* Galeria e Produtos: empilhados no celular, lado a lado no desktop */
export const Duplo = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.espacos.lg};

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: repeat(2, 1fr);
  }
`;