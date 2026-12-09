import styled from 'styled-components';

export const Coluna = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.lg};
`;

export const Titulo = styled.h1`
  ${({ theme }) => theme.tipografia.headlineLgMobile}
  color: ${({ theme }) => theme.cores.sobreFundo};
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

export const Resumo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  box-shadow: ${({ theme }) => theme.sombras.lg};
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