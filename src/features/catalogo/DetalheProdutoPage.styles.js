import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Cabecalho = styled.header`
  position: sticky;
  top: 12px;
  z-index: 40;
  padding: 0 ${({ theme }) => theme.espacos.md};
`;

export const Pilula = styled.div`
  max-width: 960px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: 8px 16px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.sm};
`;

export const BotaoRedondo = styled(Link)`
  position: relative;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }
`;

export const Contador = styled.span`
  position: absolute;
  top: -2px;
  right: -2px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.secundaria};
  color: ${({ theme }) => theme.cores.sobreSecundaria};
  font-size: 10px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
`;

export const TituloTopo = styled.span`
  ${({ theme }) => theme.tipografia.titleMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const Conteudo = styled.main`
  flex: 1;
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.espacos.lg} ${({ theme }) => theme.espacos.md} 128px;

  ${({ theme }) => theme.media.md} {
    padding-bottom: 108px;
  }
`;

export const Cartao = styled.section`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.espacos.lg};
  align-items: center;
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.sm};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: 1fr 1fr;
    padding: ${({ theme }) => theme.espacos.xxl};
  }
`;

export const CaixaFoto = styled.div`
  aspect-ratio: 1 / 1;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.raios.xxl};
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
    font-size: 64px;
  }
`;

export const Detalhes = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};
`;

export const Selo = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  align-self: flex-start;
  padding: 4px 12px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Titulo = styled.h1`
  ${({ theme }) => theme.tipografia.headlineLgMobile}
  color: ${({ theme }) => theme.cores.sobreFundo};

  ${({ theme }) => theme.media.md} {
    ${({ theme }) => theme.tipografia.headlineLg}
  }
`;

export const Preco = styled.p`
  ${({ theme }) => theme.tipografia.headlineMd}
  color: ${({ theme }) => theme.cores.primaria};
  font-variant-numeric: tabular-nums;
`;

export const Descricao = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const BarraFixa = styled.div`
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
  max-width: 960px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 50%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.lg};

  ${({ theme }) => theme.media.md} {
    padding: ${({ theme }) => theme.espacos.md} ${({ theme }) => theme.espacos.lg};
  }
`;

export const ControleQuantidade = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 4px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 60%, transparent);
`;

export const BotaoQtd = styled.button`
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  color: ${({ theme }) => theme.cores.sobreFundo};
  font-weight: 600;
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }
`;

export const ValorQtd = styled.span`
  ${({ theme }) => theme.tipografia.labelLg}
  padding: 0 ${({ theme }) => theme.espacos.md};
  font-variant-numeric: tabular-nums;
`;

export const BotoesBarra = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.espacos.sm};
  min-width: 200px;
`;

export const BotaoAdicionar = styled.button`
  ${({ theme }) => theme.tipografia.labelLg}
  flex: 1;
  padding: 14px ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  font-variant-numeric: tabular-nums;
  transition: background ${({ theme }) => theme.movimento.estado};

  ${({ theme }) => theme.media.md} {
    flex: 0 1 auto;
    min-width: 240px;
  }

  &:hover {
    background: ${({ theme }) => theme.cores.primariaContainer};
  }
`;

export const BotaoVerPedido = styled(Link)`
  ${({ theme }) => theme.tipografia.labelMd}
  flex-shrink: 0;
  padding: 14px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.primaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }
`;

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  padding: ${({ theme }) => theme.espacos.xxl} 0;
  text-align: center;
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const LinkVoltar = styled(Link)`
  ${({ theme }) => theme.tipografia.labelLg}
  display: block;
  text-align: center;
  color: ${({ theme }) => theme.cores.primaria};
`;
