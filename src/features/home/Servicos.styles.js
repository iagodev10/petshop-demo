import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Secao = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};
`;

/* ---------- Cabeçalho da seção ---------- */

export const Cabecalho = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.md};
`;

export const Etiqueta = styled.p`
  ${({ theme }) => theme.tipografia.labelMd}
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Titulo = styled.h2`
  ${({ theme }) => theme.tipografia.headlineLgMobile}
  color: ${({ theme }) => theme.cores.sobreFundo};

  ${({ theme }) => theme.media.md} {
    ${({ theme }) => theme.tipografia.headlineLg}
  }
`;

export const BotaoSeta = styled(Link)`
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 50%, transparent);
  color: ${({ theme }) => theme.cores.sobreFundo};
  transition: background ${({ theme }) => theme.movimento.estado},
    color ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.primaria};
    color: ${({ theme }) => theme.cores.sobrePrimaria};
  }
`;

/* ---------- Cards ---------- */

export const Lista = styled.div`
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

/* Moldura da foto: proporção 4:3, com fundo cinza se a foto faltar */
export const MolduraFoto = styled.div`
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: ${({ theme }) => theme.cores.superficieMedia};
`;

export const Foto = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform ${({ theme }) => theme.movimento.entrada};
`;

export const FotoVazia = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.cores.primaria};

  .material-symbols-outlined {
    font-size: 40px;
  }
`;

export const Preco = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 12px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: color-mix(
    in srgb,
    ${({ theme }) => theme.cores.superficieMaisBaixa} 95%,
    transparent
  );
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const Cartao = styled(Link)`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 30%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.sm};

  &:hover ${Foto} {
    transform: scale(1.05);
  }
`;

export const Corpo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.xs};
  padding: ${({ theme }) => theme.espacos.md};
`;

export const Nome = styled.h3`
  ${({ theme }) => theme.tipografia.titleLg}
  font-family: ${({ theme }) => theme.fontes.corpo};
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const Descricao = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Acao = styled.span`
  ${({ theme }) => theme.tipografia.labelMd}
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.xs};
  padding-top: ${({ theme }) => theme.espacos.xs};
  color: ${({ theme }) => theme.cores.primaria};

  .material-symbols-outlined {
    font-size: 14px;
  }
`;