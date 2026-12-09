import { Link } from 'react-router-dom';
import styled from 'styled-components';

// Cor do texto do "Próximo banho" conforme o tom
const coresTom = (cores) => ({
  agendado: cores.primaria,
  atrasado: cores.secundaria,
  neutro: cores.sobreSuperficieVariante,
});

export const Cartao = styled.article`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.sm};
`;

export const Topo = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.md};
`;

export const Foto = styled.img`
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMedia};
`;

export const Info = styled.div`
  min-width: 0;
`;

export const NomeLinha = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const Nome = styled.h2`
  ${({ theme }) => theme.tipografia.headlineSm}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

/* $destaque: o porte grande ganha a cor terracota clara */
export const Selo = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  padding: 2px 10px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.secundariaContainer : theme.cores.superficieMedia};
  color: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.sobreSecundariaContainer : theme.cores.sobreFundo};
`;

export const Detalhe = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const ProximoBanho = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.sm};
  border-radius: ${({ theme }) => theme.raios.xl};
  background: ${({ theme }) => theme.cores.superficieBaixa};
`;

export const Rotulo = styled.div`
  ${({ theme }) => theme.tipografia.bodySm}
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.xs};
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};

  .material-symbols-outlined {
    font-size: 16px;
  }
`;

export const Valor = styled.span`
  ${({ theme }) => theme.tipografia.labelMd}
  font-variant-numeric: tabular-nums;
  text-align: right;
  color: ${({ theme, $tom }) => coresTom(theme.cores)[$tom]};
`;

export const Acoes = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const BotaoPrincipal = styled(Link)`
  ${({ theme }) => theme.tipografia.labelMd}
  flex: 1;
  padding: 10px ${({ theme }) => theme.espacos.md};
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
  padding: 10px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }
`;

export const FotoVazia = styled.div`
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMedia};
  color: ${({ theme }) => theme.cores.primaria};

  .material-symbols-outlined {
    font-size: 32px;
  }
`;