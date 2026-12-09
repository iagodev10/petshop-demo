import styled from 'styled-components';

export const Grupo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const Rotulo = styled.span`
  ${({ theme }) => theme.tipografia.labelMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const Grade = styled.div`
  display: grid;
  grid-template-columns: repeat(${({ $colunas }) => $colunas}, minmax(0, 1fr));
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const Pilula = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: 12px 8px;
  text-align: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  border: 1px solid
    ${({ theme, $ativo }) => ($ativo ? theme.cores.primaria : theme.cores.contornoSuave)};
  background: ${({ theme, $ativo }) =>
    $ativo ? theme.cores.primaria : theme.cores.superficieBaixa};
  color: ${({ theme, $ativo }) => ($ativo ? theme.cores.sobrePrimaria : theme.cores.sobreFundo)};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme, $ativo }) =>
      $ativo ? theme.cores.primariaContainer : theme.cores.superficieMedia};
  }
`;

export const Erro = styled.span`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.erro};
`;