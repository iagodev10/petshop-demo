import { Link } from 'react-router-dom';
import styled from 'styled-components';

/* Tela de foco sem cabeçalho: o cartão fica centralizado na tela */
export const Tela = styled.main`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.espacos.md};
`;

export const Cartao = styled.section`
  width: 100%;
  max-width: 448px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.lg};
  padding: ${({ theme }) => theme.espacos.lg};
  text-align: center;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.sm};

  ${({ theme }) => theme.media.md} {
    padding: ${({ theme }) => theme.espacos.xxl};
  }
`;

export const Selo = styled.div`
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.sucessoContainer};
  color: ${({ theme }) => theme.cores.sobreSucessoContainer};

  .material-symbols-outlined {
    font-size: 36px;
  }
`;

export const Textos = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const Titulo = styled.h1`
  ${({ theme }) => theme.tipografia.headlineLgMobile}
  color: ${({ theme }) => theme.cores.sobreFundo};

  ${({ theme }) => theme.media.md} {
    ${({ theme }) => theme.tipografia.headlineLg}
  }
`;

export const Descricao = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};

  strong {
    font-variant-numeric: tabular-nums;
  }
`;

export const Resumo = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.xs};
  padding: ${({ theme }) => theme.espacos.md};
  text-align: left;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieBaixa};
`;

export const RotuloResumo = styled.p`
  ${({ theme }) => theme.tipografia.labelSm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
  text-transform: uppercase;
`;

export const ItemResumo = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const TotalResumo = styled.p`
  ${({ theme }) => theme.tipografia.labelMd}
  padding-top: ${({ theme }) => theme.espacos.xs};
  color: ${({ theme }) => theme.cores.primaria};
  font-variant-numeric: tabular-nums;
`;

export const Acoes = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const BotaoWhatsapp = styled.a`
  ${({ theme }) => theme.tipografia.labelLg}
  width: 100%;
  padding: 14px ${({ theme }) => theme.espacos.lg};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.espacos.sm};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.sucesso};
  color: ${({ theme }) => theme.cores.sobreSucesso};
  transition: opacity ${({ theme }) => theme.movimento.estado};

  &:hover {
    opacity: 0.92;
  }

  .material-symbols-outlined {
    font-size: 20px;
  }
`;

export const BotaoPrincipal = styled(Link)`
  ${({ theme }) => theme.tipografia.labelLg}
  width: 100%;
  padding: 14px ${({ theme }) => theme.espacos.lg};
  text-align: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.primariaContainer};
  }
`;

export const BotaoSecundario = styled(Link)`
  ${({ theme }) => theme.tipografia.labelMd}
  width: 100%;
  padding: 12px ${({ theme }) => theme.espacos.lg};
  text-align: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }
`;

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;
