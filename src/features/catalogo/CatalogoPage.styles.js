import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Pagina = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.lg};
  padding-bottom: ${({ $comBarra }) => ($comBarra ? '96px' : '0')};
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

export const CampoBusca = styled.div`
  position: relative;
  width: 100%;

  ${({ theme }) => theme.media.md} {
    width: 288px;
  }

  .material-symbols-outlined {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 20px;
    color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
    pointer-events: none;
  }
`;

export const InputBusca = styled.input`
  ${({ theme }) => theme.tipografia.bodyMd}
  width: 100%;
  padding: 10px ${({ theme }) => theme.espacos.md} 10px 44px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  border: 1px solid ${({ theme }) => theme.cores.contornoSuave};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.cores.primaria};
  }
`;

export const Categorias = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.xs};
  overflow-x: auto;
  padding-bottom: ${({ theme }) => theme.espacos.xs};
`;

export const PilulaCategoria = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  flex-shrink: 0;
  padding: 8px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $ativa }) =>
    $ativa ? theme.cores.primaria : theme.cores.superficieBaixa};
  color: ${({ theme, $ativa }) =>
    $ativa ? theme.cores.sobrePrimaria : theme.cores.sobreFundo};
  border: 1px solid
    ${({ theme, $ativa }) =>
      $ativa
        ? theme.cores.primaria
        : `color-mix(in srgb, ${theme.cores.contornoSuave} 60%, transparent)`};
  transition: background ${({ theme }) => theme.movimento.estado},
    color ${({ theme }) => theme.movimento.estado};
`;

export const Grade = styled.section`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.espacos.md};
  align-items: stretch;

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(2, 1fr);
  }

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const Cartao = styled.article`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.sm};
`;

export const LinkImagem = styled(Link)`
  display: block;
  aspect-ratio: 1 / 1;
  margin-bottom: ${({ theme }) => theme.espacos.sm};
  overflow: hidden;
  border-radius: ${({ theme }) => theme.raios.xl};
  background: ${({ theme }) => theme.cores.superficieBaixa};
`;

export const Foto = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const FotoVazia = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.cores.primaria};

  .material-symbols-outlined {
    font-size: 48px;
  }
`;

export const SeloCategoria = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  display: inline-block;
  padding: 2px 10px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Nome = styled.h2`
  ${({ theme }) => theme.tipografia.titleLg}
  margin-top: ${({ theme }) => theme.espacos.xs};
  color: ${({ theme }) => theme.cores.sobreFundo};

  a:hover {
    text-decoration: underline;
  }
`;

export const Preco = styled.p`
  ${({ theme }) => theme.tipografia.headlineSm}
  margin-top: ${({ theme }) => theme.espacos.xs};
  color: ${({ theme }) => theme.cores.primaria};
  font-variant-numeric: tabular-nums;
`;

export const BotaoAdicionar = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  width: 100%;
  padding: 10px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $adicionado }) =>
    $adicionado ? theme.cores.sucesso : theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme, $adicionado }) =>
      $adicionado ? theme.cores.sucesso : theme.cores.primariaContainer};
  }
`;

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  padding: ${({ theme }) => theme.espacos.xxl} 0;
  text-align: center;
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

/* ---------- Barra fixa inferior do carrinho ---------- */

export const BarraPedidoWrapper = styled.div`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 88px;
  z-index: 35;
  padding: 0 ${({ theme }) => theme.espacos.md};
  pointer-events: none;

  ${({ theme }) => theme.media.lg} {
    bottom: 16px;
  }
`;

export const BarraPedido = styled.div`
  pointer-events: auto;
  max-width: ${({ theme }) => theme.larguraFoco};
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: 12px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  box-shadow: ${({ theme }) => theme.sombras.lg};

  ${({ theme }) => theme.media.md} {
    padding: 14px ${({ theme }) => theme.espacos.lg};
  }
`;

export const BarraInfo = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
  min-width: 0;
`;

export const BarraIcone = styled.span`
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: color-mix(in srgb, ${({ theme }) => theme.cores.sobrePrimaria} 16%, transparent);
  color: ${({ theme }) => theme.cores.sobrePrimaria};

  .material-symbols-outlined {
    font-size: 20px;
  }
`;

export const BarraQtd = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobrePrimariaContainer};
`;

export const BarraTotal = styled.p`
  ${({ theme }) => theme.tipografia.titleMd}
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  font-variant-numeric: tabular-nums;
`;

export const BotaoVerPedido = styled(Link)`
  ${({ theme }) => theme.tipografia.labelLg}
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.xs};
  padding: 10px ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  color: ${({ theme }) => theme.cores.primaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieBaixa};
  }

  .material-symbols-outlined {
    font-size: 18px;
  }
`;
