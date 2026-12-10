import styled, { css } from 'styled-components';

const estilosSelo = {
  confirmado: css`
    background: ${({ theme }) => theme.cores.sucessoContainer};
    color: ${({ theme }) => theme.cores.sobreSucessoContainer};
  `,
  em_atendimento: css`
    background: ${({ theme }) => theme.cores.avisoContainer};
    color: ${({ theme }) => theme.cores.sobreAvisoContainer};
  `,
  concluido: css`
    background: ${({ theme }) => theme.cores.superficieMedia};
    color: ${({ theme }) => theme.cores.sobreFundo};
  `,
  cancelado: css`
    background: ${({ theme }) => theme.cores.erroContainer};
    color: ${({ theme }) => theme.cores.sobreErroContainer};
  `,
};

export const Cartao = styled.article`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.sm};
`;

export const CartaoHistorico = styled(Cartao)`
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.md};
`;

export const Topo = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const Esquerda = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.md};
  min-width: 0;
`;

export const Foto = styled.img`
  width: ${({ $compacta }) => ($compacta ? '48px' : '56px')};
  height: ${({ $compacta }) => ($compacta ? '48px' : '56px')};
  flex-shrink: 0;
  object-fit: cover;
  border-radius: ${({ theme, $compacta }) => ($compacta ? theme.raios.xl : theme.raios.xxl)};
  background: ${({ theme }) => theme.cores.superficieMedia};
`;

export const FotoVazia = styled.div`
  width: ${({ $compacta }) => ($compacta ? '48px' : '56px')};
  height: ${({ $compacta }) => ($compacta ? '48px' : '56px')};
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme, $compacta }) => ($compacta ? theme.raios.xl : theme.raios.xxl)};
  background: ${({ theme }) => theme.cores.superficieMedia};
  color: ${({ theme }) => theme.cores.primaria};

  .material-symbols-outlined {
    font-size: ${({ $compacta }) => ($compacta ? '24px' : '28px')};
  }
`;

export const Info = styled.div`
  min-width: 0;
`;

export const Titulo = styled.h2`
  ${({ theme, $compacto }) =>
    $compacto ? theme.tipografia.titleMd : theme.tipografia.titleLg}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const Subtitulo = styled.p`
  ${({ theme, $compacto }) =>
    $compacto ? theme.tipografia.bodySm : theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
  font-variant-numeric: tabular-nums;
`;

export const Selo = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  flex-shrink: 0;
  padding: 4px 12px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  ${({ $variante }) => estilosSelo[$variante] ?? estilosSelo.concluido}
`;

export const Rodape = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
  padding-top: ${({ theme }) => theme.espacos.sm};
  border-top: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
`;

export const Pagamento = styled.span`
  ${({ theme }) => theme.tipografia.labelMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
  font-variant-numeric: tabular-nums;
`;

export const Acoes = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const BotaoWhatsapp = styled.a`
  ${({ theme }) => theme.tipografia.labelMd}
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.sucessoContainer};
  color: ${({ theme }) => theme.cores.sobreSucessoContainer};
  transition: opacity ${({ theme }) => theme.movimento.estado};

  &:hover {
    opacity: 0.9;
  }

  .material-symbols-outlined {
    font-size: 16px;
  }
`;

export const LadoDireitoHistorico = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const BotaoRemarcar = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: 8px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }
`;

export const BotaoCancelar = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: 8px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.erroContainer};
  color: ${({ theme }) => theme.cores.sobreErroContainer};
  transition: opacity ${({ theme }) => theme.movimento.estado};

  &:hover {
    opacity: 0.9;
  }
`;
