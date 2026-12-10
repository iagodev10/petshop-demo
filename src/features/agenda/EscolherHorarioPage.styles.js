import styled from 'styled-components';

export const Coluna = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.lg};
  padding-bottom: 128px;

  ${({ theme }) => theme.media.md} {
    padding-bottom: 104px;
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

export const BannerRemarcar = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  padding: ${({ theme }) => theme.espacos.sm} ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.lg};
  background: ${({ theme }) => theme.cores.avisoContainer};
  color: ${({ theme }) => theme.cores.sobreAvisoContainer};
`;

export const SecaoHorarios = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const TituloHorarios = styled.h2`
  ${({ theme }) => theme.tipografia.titleMd}
  text-transform: capitalize;
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const GradeHorarios = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.espacos.sm};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const Horario = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: 12px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  border: 1px solid
    ${({ theme, $ativo }) => ($ativo ? theme.cores.primaria : theme.cores.contornoSuave)};
  background: ${({ theme, $ativo }) =>
    $ativo ? theme.cores.primaria : theme.cores.superficieMaisBaixa};
  color: ${({ theme, $ativo }) => ($ativo ? theme.cores.sobrePrimaria : theme.cores.sobreFundo)};
  transition: border-color ${({ theme }) => theme.movimento.estado};

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.cores.primaria};
  }

  /* Horário ocupado ou que já passou */
  &:disabled {
    background: ${({ theme }) => theme.cores.superficieMedia};
    border-color: ${({ theme }) => theme.cores.superficieMedia};
    color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
    text-decoration: line-through;
    cursor: not-allowed;
  }
`;

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  text-align: center;
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Rodape = styled.div`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 35;
  padding: 0 ${({ theme }) => theme.espacos.md} calc(12px + env(safe-area-inset-bottom));
  pointer-events: none;
`;

export const BarraInterna = styled.div`
  pointer-events: auto;
  max-width: ${({ theme }) => theme.larguraFoco};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 50%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.lg};

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: ${({ theme }) => theme.espacos.md} ${({ theme }) => theme.espacos.lg};
  }
`;

export const ResumoBarra = styled.div`
  min-width: 0;
`;

export const RotuloBarra = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const ValorBarra = styled.p`
  ${({ theme }) => theme.tipografia.titleMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
  text-transform: capitalize;
  font-variant-numeric: tabular-nums;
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
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  ${({ theme }) => theme.media.md} {
    width: auto;
  }

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.cores.primariaContainer};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .material-symbols-outlined {
    font-size: 18px;
  }
`;