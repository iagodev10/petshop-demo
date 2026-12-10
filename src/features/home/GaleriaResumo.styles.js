import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Grade = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const Item = styled(Link)`
  display: block;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.raios.xl};
  background: ${({ theme }) => theme.cores.superficieMedia};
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
    font-size: 28px;
  }
`;