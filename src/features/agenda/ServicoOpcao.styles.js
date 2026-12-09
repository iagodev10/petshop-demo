import styled from 'styled-components';

export const Cartao = styled.label`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.md};
  cursor: pointer;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  box-shadow: ${({ theme }) => theme.sombras.sm};
  border: 2px solid
    ${({ theme, $ativo }) =>
      $ativo
        ? theme.cores.primaria
        : `color-mix(in srgb, ${theme.cores.contornoSuave} 50%, transparent)`};
  transition: border-color ${({ theme }) => theme.movimento.estado};

  &:hover {
    border-color: ${({ theme }) => theme.cores.primaria};
  }
`;

export const Esquerda = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.espacos.md};
  min-width: 0;
`;

export const Caixa = styled.input`
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  margin-top: 4px;
  cursor: pointer;
  accent-color: ${({ theme }) => theme.cores.primaria};
`;

export const Nome = styled.p`
  ${({ theme }) => theme.tipografia.titleLg}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const Descricao = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Tabela = styled.p`
  ${({ theme }) => theme.tipografia.labelSm}
  margin-top: ${({ theme }) => theme.espacos.xs};
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Preco = styled.span`
  ${({ theme }) => theme.tipografia.headlineSm}
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.cores.primaria};
`;