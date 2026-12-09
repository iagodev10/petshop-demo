import styled, { css } from 'styled-components';

export const Wrapper = styled.label`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const Rotulo = styled.span`
  ${({ theme }) => theme.tipografia.labelMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

/* $erro = true pinta a borda de vermelho */
const estiloEntrada = css`
  ${({ theme }) => theme.tipografia.bodyLg}
  width: 100%;
  padding: 12px 16px;
  border-radius: ${({ theme }) => theme.raios.md};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  border: 1px solid
    ${({ theme, $erro }) => ($erro ? theme.cores.erro : theme.cores.contornoSuave)};
  color: ${({ theme }) => theme.cores.sobreFundo};

  &::placeholder {
    color: ${({ theme }) => theme.cores.contorno};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme, $erro }) => ($erro ? theme.cores.erro : theme.cores.primaria)};
    box-shadow: 0 0 0 1px
      ${({ theme, $erro }) => ($erro ? theme.cores.erro : theme.cores.primaria)};
  }
`;

export const Entrada = styled.input`
  ${estiloEntrada}
`;

export const AreaTexto = styled.textarea`
  ${estiloEntrada}
  min-height: 88px;
  resize: vertical;
`;

export const Erro = styled.span`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.erro};
`;

export const Dica = styled.span`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;