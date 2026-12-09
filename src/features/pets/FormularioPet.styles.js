import styled from 'styled-components';

export const Formulario = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.lg};
`;

export const GradeCampos = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.espacos.md};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: 1fr 1fr;
  }
`;

export const Tutor = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};
  padding-top: ${({ theme }) => theme.espacos.md};
  border-top: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
`;

export const TituloTutor = styled.h2`
  ${({ theme }) => theme.tipografia.titleMd}
  font-family: ${({ theme }) => theme.fontes.corpo};
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const ErroEnvio = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  padding: ${({ theme }) => theme.espacos.sm} ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.md};
  background: ${({ theme }) => theme.cores.erroContainer};
  color: ${({ theme }) => theme.cores.sobreErroContainer};
`;

export const BotaoSalvar = styled.button`
  ${({ theme }) => theme.tipografia.labelLg}
  width: 100%;
  padding: 14px ${({ theme }) => theme.espacos.lg};
  border: 0;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.cores.primariaContainer};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;