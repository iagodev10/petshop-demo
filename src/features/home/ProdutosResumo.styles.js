import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Grade = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const Item = styled(Link)`
  min-width: 0;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.sm};
  border-radius: ${({ theme }) => theme.raios.xl};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }
`;

export const Foto = styled.img`
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.raios.lg};
  background: ${({ theme }) => theme.cores.superficieMedia};
`;

export const FotoVazia = styled.div`
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.lg};
  background: ${({ theme }) => theme.cores.superficieMedia};
  color: ${({ theme }) => theme.cores.primaria};

  .material-symbols-outlined {
    font-size: 24px;
  }
`;

export const Textos = styled.div`
  min-width: 0;
`;

/* Nome longo termina em "…" em vez de quebrar linha */
export const Nome = styled.p`
  ${({ theme }) => theme.tipografia.titleMd}
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const Preco = styled.p`
  ${({ theme }) => theme.tipografia.labelMd}
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.cores.primaria};
`;