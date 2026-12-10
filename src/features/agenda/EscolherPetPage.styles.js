import { Link } from 'react-router-dom';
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

export const BannerRemarcar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.sm} ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.lg};
  background: ${({ theme }) => theme.cores.avisoContainer};
  color: ${({ theme }) => theme.cores.sobreAvisoContainer};
  ${({ theme }) => theme.tipografia.bodySm}
`;

export const BotaoBanner = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: 6px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const Lista = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.espacos.md};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const CartaoNovo = styled(Link)`
  ${({ theme }) => theme.tipografia.labelLg}
  min-height: 96px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  border: 1px dashed ${({ theme }) => theme.cores.contorno};
  color: ${({ theme }) => theme.cores.primaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }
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
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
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

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  text-align: center;
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;