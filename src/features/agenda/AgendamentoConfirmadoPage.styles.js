import { Link } from 'react-router-dom';
import styled from 'styled-components';

/* Tela de foco sem cabeçalho: o cartão fica centralizado na tela */
export const Tela = styled.main`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.espacos.md};
`;

export const Cartao = styled.section`
  width: 100%;
  max-width: 448px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.lg};
  padding: ${({ theme }) => theme.espacos.lg};
  text-align: center;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.sm};

  ${({ theme }) => theme.media.md} {
    padding: ${({ theme }) => theme.espacos.xxl};
  }
`;

export const Selo = styled.div`
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.sucessoContainer};
  color: ${({ theme }) => theme.cores.sobreSucessoContainer};

  .material-symbols-outlined {
    font-size: 36px;
  }
`;

export const Textos = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const Titulo = styled.h1`
  ${({ theme }) => theme.tipografia.headlineLgMobile}
  color: ${({ theme }) => theme.cores.sobreFundo};

  ${({ theme }) => theme.media.md} {
    ${({ theme }) => theme.tipografia.headlineLg}
  }
`;

export const Descricao = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

/* ---------- Resumo do agendamento ---------- */

export const Resumo = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.md};
  text-align: left;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieBaixa};
`;

export const Linha = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.md};
`;

export const LinhaPagamento = styled(Linha)`
  padding-top: ${({ theme }) => theme.espacos.xs};
  border-top: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
`;

export const Rotulo = styled.span`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
  flex-shrink: 0;
`;

export const Valor = styled.span`
  ${({ theme }) => theme.tipografia.labelMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
  text-align: right;
  font-variant-numeric: tabular-nums;
`;

export const ValorPagamento = styled(Valor)`
  color: ${({ theme }) => theme.cores.primaria};
`;

/* ---------- Ações ---------- */

export const Acoes = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const BotaoCalendario = styled.button`
  ${({ theme }) => theme.tipografia.labelLg}
  width: 100%;
  padding: 14px ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 60%, transparent);
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }
`;

export const BotaoPrincipal = styled(Link)`
  ${({ theme }) => theme.tipografia.labelLg}
  width: 100%;
  padding: 14px ${({ theme }) => theme.espacos.lg};
  text-align: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.primariaContainer};
  }
`;

export const LinksRodape = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.espacos.md};
  padding-top: ${({ theme }) => theme.espacos.xs};
`;

export const LinkAgendamentos = styled(Link)`
  ${({ theme }) => theme.tipografia.labelMd}
  color: ${({ theme }) => theme.cores.primaria};

  &:hover {
    text-decoration: underline;
  }
`;

export const LinkReenviarWhatsapp = styled.a`
  ${({ theme }) => theme.tipografia.labelMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};

  &:hover {
    color: ${({ theme }) => theme.cores.primaria};
    text-decoration: underline;
  }
`;

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;
