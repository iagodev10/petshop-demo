import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Cabecalho = styled.header`
  position: sticky;
  top: 12px;
  z-index: 40;
  padding: 0 ${({ theme }) => theme.espacos.md};
`;

export const Pilula = styled.div`
  max-width: ${({ theme }) => theme.larguraFoco};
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

export const Titulo = styled.span`
  ${({ theme }) => theme.tipografia.titleMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;