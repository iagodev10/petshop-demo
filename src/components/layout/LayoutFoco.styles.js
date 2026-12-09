import styled from 'styled-components';

export const Pagina = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding-bottom: ${({ theme }) => theme.espacos.xxl};
`;

// As telas de foco usam este <Conteudo> para ficarem centralizadas e estreitas
export const Conteudo = styled.main`
  flex: 1;
  width: 100%;
  max-width: ${({ theme }) => theme.larguraFoco};
  margin: 0 auto;
  padding: ${({ theme }) => theme.espacos.lg} ${({ theme }) => theme.espacos.md} 0;
`;