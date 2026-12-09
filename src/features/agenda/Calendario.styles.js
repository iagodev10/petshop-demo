import styled from 'styled-components';

export const Cartao = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.sm};
`;

export const Topo = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Mes = styled.h2`
  ${({ theme }) => theme.tipografia.titleLg}
  text-transform: capitalize;
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const Setas = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const Seta = styled.button`
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
  cursor: pointer;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .material-symbols-outlined {
    font-size: 20px;
  }
`;

export const Grade = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: ${({ theme }) => theme.espacos.xs};
  text-align: center;
`;

export const NomeDia = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Dia = styled.button`
  ${({ theme }) => theme.tipografia.bodyMd}
  min-height: 40px;
  border: 0;
  border-radius: ${({ theme }) => theme.raios.pilula};
  font-variant-numeric: tabular-nums;
  font-weight: ${({ $ativo }) => ($ativo ? 600 : 400)};
  background: ${({ theme, $ativo }) =>
    $ativo ? theme.cores.primaria : theme.cores.superficieBaixa};
  color: ${({ theme, $ativo }) => ($ativo ? theme.cores.sobrePrimaria : theme.cores.sobreFundo)};
  text-decoration: ${({ $passado }) => ($passado ? 'line-through' : 'none')};
  cursor: pointer;
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover:not(:disabled) {
    background: ${({ theme, $ativo }) =>
      $ativo ? theme.cores.primariaContainer : theme.cores.superficieMedia};
  }

  /* Dia passado, fechado (domingo) ou lotado */
  &:disabled {
    background: transparent;
    color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
    opacity: 0.55;
    cursor: not-allowed;
  }
`;