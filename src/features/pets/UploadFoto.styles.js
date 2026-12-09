import styled from 'styled-components';

export const Linha = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.md};
`;

export const Moldura = styled.div`
  width: 80px;
  height: 80px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  border: 1px dashed ${({ theme }) => theme.cores.contorno};
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};

  .material-symbols-outlined {
    font-size: 24px;
  }
`;

export const Previa = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const Coluna = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const Botao = styled.label`
  ${({ theme }) => theme.tipografia.labelMd}
  display: inline-flex;
  padding: 8px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
  cursor: pointer;
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }

  &:focus-within {
    outline: 2px solid ${({ theme }) => theme.cores.primaria};
    outline-offset: 2px;
  }
`;

/* O input real fica invisível; o <label> acima faz o papel de botão */
export const InputOculto = styled.input`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
`;

export const Dica = styled.span`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Erro = styled.span`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.erro};
`;