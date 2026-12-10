import styled from 'styled-components';

export const Cartao = styled.label`
  position: relative;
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
  transition: border-color ${({ theme }) => theme.movimento.estado},
    background ${({ theme }) => theme.movimento.estado};

  &:hover {
    border-color: ${({ theme }) => theme.cores.primaria};
  }

  &:has(input:focus-visible) {
    outline: 2px solid ${({ theme }) => theme.cores.primaria};
    outline-offset: 2px;
  }
`;

export const CaixaOculta = styled.input`
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
  pointer-events: none;
`;

export const Esquerda = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.espacos.md};
  min-width: 0;
  flex: 1;
`;

export const IconeServico = styled.span`
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.lg};
  background: ${({ theme, $ativo }) =>
    $ativo ? theme.cores.primaria : theme.cores.superficieBaixa};
  color: ${({ theme, $ativo }) =>
    $ativo ? theme.cores.sobrePrimaria : theme.cores.primaria};
  transition: background ${({ theme }) => theme.movimento.estado},
    color ${({ theme }) => theme.movimento.estado};

  .material-symbols-outlined {
    font-size: 22px;
  }
`;

export const Textos = styled.div`
  min-width: 0;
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

export const Direita = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
  flex-shrink: 0;
`;

export const Preco = styled.span`
  ${({ theme }) => theme.tipografia.headlineSm}
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.cores.primaria};
`;

export const Marca = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme, $ativo }) =>
    $ativo ? theme.cores.primaria : theme.cores.contornoSuave};
  transition: color ${({ theme }) => theme.movimento.estado};

  .material-symbols-outlined {
    font-size: 24px;
    font-variation-settings: 'FILL' ${({ $ativo }) => ($ativo ? 1 : 0)}, 'wght' 400, 'GRAD' 0, 'opsz' 24;
  }
`;