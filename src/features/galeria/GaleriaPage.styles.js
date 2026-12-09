import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Pagina = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.lg};
`;

export const Cabecalho = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }
`;

export const Etiqueta = styled.p`
  ${({ theme }) => theme.tipografia.labelMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
  text-transform: uppercase;
  letter-spacing: 0.05em;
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

export const Filtros = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const PilulaFiltro = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: ${({ theme }) => theme.espacos.sm} ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $ativo }) =>
    $ativo ? theme.cores.primaria : theme.cores.superficieBaixa};
  color: ${({ theme, $ativo }) =>
    $ativo ? theme.cores.sobrePrimaria : theme.cores.sobreFundo};
  border: 1px solid
    ${({ theme, $ativo }) =>
      $ativo
        ? theme.cores.primaria
        : `color-mix(in srgb, ${theme.cores.contornoSuave} 60%, transparent)`};
  transition: background ${({ theme }) => theme.movimento.estado},
    color ${({ theme }) => theme.movimento.estado};
`;

export const Grade = styled.section`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${({ theme }) => theme.espacos.md};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const Foto = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform ${({ theme }) => theme.movimento.entrada};
`;

export const CartaoFoto = styled.button`
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  text-align: left;

  &:hover ${Foto} {
    transform: scale(1.05);
  }
`;

export const FotoVazia = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.cores.primaria};

  .material-symbols-outlined {
    font-size: 56px;
  }
`;

export const SeloEspecie = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 10px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: color-mix(in srgb, ${({ theme }) => theme.cores.superficieMaisBaixa} 90%, transparent);
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const Sobreposicao = styled.div`
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  padding: ${({ theme }) => theme.espacos.md};
  background: linear-gradient(
    to top,
    color-mix(in srgb, ${({ theme }) => theme.cores.primaria} 90%, transparent),
    transparent
  );
  color: ${({ theme }) => theme.cores.sobrePrimaria};
`;

export const NomePet = styled.p`
  ${({ theme }) => theme.tipografia.titleMd}
`;

export const ServicoPet = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobrePrimariaContainer};
`;

/* ---------- Lightbox Modal ---------- */

export const FundoModal = styled.div`
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.espacos.md};
  background: color-mix(in srgb, ${({ theme }) => theme.cores.sobreFundo} 75%, transparent);
`;

export const JanelaModal = styled.div`
  width: 100%;
  max-width: 448px;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  box-shadow: ${({ theme }) => theme.sombras.lg};
`;

export const CaixaFotoModal = styled.div`
  position: relative;
  aspect-ratio: 1 / 1;
  background: ${({ theme }) => theme.cores.superficieBaixa};
`;

export const FotoModal = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const BotaoFechar = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
  box-shadow: ${({ theme }) => theme.sombras.sm};
`;

export const RodapeModal = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.lg};
`;

export const TituloModal = styled.h2`
  ${({ theme }) => theme.tipografia.headlineSm}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const ServicoModal = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const BotaoAgendar = styled(Link)`
  ${({ theme }) => theme.tipografia.labelMd}
  flex-shrink: 0;
  padding: 10px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.primariaContainer};
  }
`;

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  padding: ${({ theme }) => theme.espacos.xxl} 0;
  text-align: center;
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;
