import { Link, NavLink } from 'react-router-dom';
import styled from 'styled-components';

export const Pagina = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding-bottom: ${({ theme }) => theme.espacos.xxl};
`;

export const Cabecalho = styled.header`
  position: sticky;
  top: 12px;
  z-index: 40;
  padding: 0 ${({ theme }) => theme.espacos.md};
`;

export const Barra = styled.div`
  max-width: ${({ theme }) => theme.larguraMaxima};
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: 8px 12px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.sm};

  ${({ theme }) => theme.media.md} {
    padding: 8px 16px;
  }
`;

export const Marca = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.xs};
  padding-left: 2px;
  flex-shrink: 0;
`;

export const IconeMarca = styled.span`
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};

  .material-symbols-outlined {
    font-size: 18px;
  }
`;

export const NomeMarca = styled.span`
  font-family: ${({ theme }) => theme.fontes.titulo};
  font-size: 15px;
  font-weight: 900;
  letter-spacing: -0.2px;
  color: ${({ theme }) => theme.cores.primaria};

  ${({ theme }) => theme.media.md} {
    ${({ theme }) => theme.tipografia.titleLg}
    font-family: ${({ theme }) => theme.fontes.titulo};
    font-weight: 900;
  }
`;

export const SufixoMarca = styled.span`
  display: none;

  ${({ theme }) => theme.media.md} {
    display: inline;
  }
`;

export const Navegacao = styled.nav`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const ItemNav = styled(NavLink)`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: 6px 10px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  color: ${({ theme }) => theme.cores.sobreFundo};
  white-space: nowrap;
  transition: background ${({ theme }) => theme.movimento.estado},
    color ${({ theme }) => theme.movimento.estado};

  ${({ theme }) => theme.media.md} {
    padding: 8px 16px;
  }

  &:hover {
    background: ${({ theme }) => theme.cores.superficieBaixa};
  }

  &.active {
    background: ${({ theme }) => theme.cores.primaria};
    color: ${({ theme }) => theme.cores.sobrePrimaria};
  }
`;

export const TextoAgendaCurto = styled.span`
  ${({ theme }) => theme.media.md} {
    display: none;
  }
`;

export const TextoAgendaLongo = styled.span`
  display: none;

  ${({ theme }) => theme.media.md} {
    display: inline;
  }
`;

export const BotaoVerApp = styled(Link)`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: 6px 10px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
  white-space: nowrap;
  transition: background ${({ theme }) => theme.movimento.estado};

  ${({ theme }) => theme.media.md} {
    padding: 8px 16px;
  }

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }
`;
