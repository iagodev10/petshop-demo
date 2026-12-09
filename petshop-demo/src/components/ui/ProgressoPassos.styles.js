import styled from 'styled-components';

export const Barras = styled.div`
  display: grid;
  grid-template-columns: repeat(${({ $total }) => $total}, 1fr);
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const Barra = styled.div`
  height: 8px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $ativa }) =>
    $ativa ? theme.cores.primaria : theme.cores.superficieAlta};
  transition: background ${({ theme }) => theme.movimento.estado};
`;