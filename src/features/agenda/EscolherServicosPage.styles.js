import styled from 'styled-components';

export const Coluna = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.lg};
  padding-bottom: 148px;

  ${({ theme }) => theme.media.md} {
    padding-bottom: 112px;
  }
`;

export const Titulo = styled.h1`
  ${({ theme }) => theme.tipografia.headlineLgMobile}
  color: ${({ theme }) => theme.cores.sobreFundo};

  ${({ theme }) => theme.media.md} {
    ${({ theme }) => theme.tipografia.headlineLg}
  }
`;

export const Subtitulo = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Lista = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
`;

/* ---------- Resumo com o total ---------- */

export const BarraFixa = styled.div`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 35;
  padding: 0 ${({ theme }) => theme.espacos.md} calc(12px + env(safe-area-inset-bottom));
  pointer-events: none;
`;

export const Resumo = styled.div`
  pointer-events: auto;
  max-width: ${({ theme }) => theme.larguraFoco};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  box-shadow: ${({ theme }) => theme.sombras.lg};

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: ${({ theme }) => theme.espacos.md};
    padding: ${({ theme }) => theme.espacos.md} ${({ theme }) => theme.espacos.lg};
  }
`;

export const Contagem = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobrePrimariaContainer};
`;

export const Total = styled.p`
  ${({ theme }) => theme.tipografia.headlineLgMobile}
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.cores.sobrePrimaria};
`;

export const BotaoContinuar = styled.button`
  ${({ theme }) => theme.tipografia.labelLg}
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: 14px ${({ theme }) => theme.espacos.xl};
  border: 0;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  color: ${({ theme }) => theme.cores.primaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  ${({ theme }) => theme.media.md} {
    width: auto;
    flex-shrink: 0;
  }

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.cores.superficieBaixa};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .material-symbols-outlined {
    font-size: 18px;
  }
`;

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  text-align: center;
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;