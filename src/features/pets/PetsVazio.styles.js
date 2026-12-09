import styled from 'styled-components';

export const Caixa = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.xxl} ${({ theme }) => theme.espacos.lg};
  text-align: center;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px dashed ${({ theme }) => theme.cores.contornoSuave};
`;

export const Circulo = styled.div`
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.primaria};

  .material-symbols-outlined {
    font-size: 36px;
  }
`;

export const Textos = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.xs};
  max-width: 384px;
`;

export const Titulo = styled.h2`
  ${({ theme }) => theme.tipografia.headlineMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const Descricao = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;