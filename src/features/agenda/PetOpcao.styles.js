import styled from 'styled-components';

export const Cartao = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.md};
  text-align: left;
  font: inherit;
  color: inherit;
  cursor: pointer;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  box-shadow: ${({ theme }) => theme.sombras.sm};
  /* A borda tem sempre 2px; só a cor muda (assim o card não "pula" ao selecionar) */
  border: 2px solid
    ${({ theme, $ativo }) =>
      $ativo
        ? theme.cores.primaria
        : `color-mix(in srgb, ${theme.cores.contornoSuave} 50%, transparent)`};
  transition: border-color ${({ theme }) => theme.movimento.estado};

  &:hover {
    border-color: ${({ theme }) => theme.cores.primaria};
  }
`;

export const Foto = styled.img`
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMedia};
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

export const Info = styled.div`
  flex: 1;
  min-width: 0;
`;

export const Linha = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const Nome = styled.p`
  ${({ theme }) => theme.tipografia.titleLg}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

/* Ícone de marcado (cheio) ou desmarcado (vazio) */
export const Marca = styled.span`
  display: flex;
  color: ${({ theme, $ativo }) => ($ativo ? theme.cores.primaria : theme.cores.contornoSuave)};

  .material-symbols-outlined {
    font-variation-settings: 'FILL' ${({ $ativo }) => ($ativo ? 1 : 0)};
  }
`;

export const Raca = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Selo = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  display: inline-block;
  margin-top: ${({ theme }) => theme.espacos.xs};
  padding: 2px 10px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.secundariaContainer : theme.cores.superficieMedia};
  color: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.sobreSecundariaContainer : theme.cores.sobreFundo};
`;