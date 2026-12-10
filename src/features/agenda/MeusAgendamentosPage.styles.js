import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Pagina = styled.div`
  max-width: 900px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.lg};
`;

export const Cabecalho = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

export const Titulo = styled.h1`
  ${({ theme }) => theme.tipografia.headlineLgMobile}
  color: ${({ theme }) => theme.cores.sobreFundo};

  ${({ theme }) => theme.media.md} {
    ${({ theme }) => theme.tipografia.headlineLg}
  }
`;

export const Subtitulo = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const BotaoNovo = styled(Link)`
  ${({ theme }) => theme.tipografia.labelLg}
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.espacos.xs};
  padding: 12px ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  ${({ theme }) => theme.media.md} {
    align-self: auto;
  }

  &:hover {
    background: ${({ theme }) => theme.cores.primariaContainer};
  }

  .material-symbols-outlined {
    font-size: 18px;
  }
`;

/* ---------- Abas Próximos / Histórico ---------- */

export const Abas = styled.div`
  display: inline-flex;
  align-self: flex-start;
  padding: 4px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
`;

export const Aba = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: 8px ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $ativa }) => ($ativa ? theme.cores.primaria : 'transparent')};
  color: ${({ theme, $ativa }) =>
    $ativa ? theme.cores.sobrePrimaria : theme.cores.sobreSuperficieVariante};
  transition: background ${({ theme }) => theme.movimento.estado},
    color ${({ theme }) => theme.movimento.estado};
`;

export const Lista = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};
`;

export const Vazio = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.xl};
  text-align: center;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
`;

export const VazioTexto = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  padding: ${({ theme }) => theme.espacos.xxl} 0;
  text-align: center;
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

/* ---------- Modal de confirmação de cancelamento ---------- */

export const ModalFundo = styled.div`
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.espacos.md};
  background: color-mix(in srgb, ${({ theme }) => theme.cores.sobreFundo} 50%, transparent);
`;

export const ModalCartao = styled.div`
  width: 100%;
  max-width: 384px;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  box-shadow: ${({ theme }) => theme.sombras.lg};
`;

export const ModalTitulo = styled.h2`
  ${({ theme }) => theme.tipografia.headlineSm}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const ModalTexto = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const ModalAviso = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  padding: ${({ theme }) => theme.espacos.sm} ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.md};
  background: ${({ theme }) => theme.cores.avisoContainer};
  color: ${({ theme }) => theme.cores.sobreAvisoContainer};
`;

export const ModalErro = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.erro};
`;

export const ModalAcoes = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
  padding-top: ${({ theme }) => theme.espacos.xs};
`;

export const BotaoManter = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  flex: 1;
  padding: 10px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }
`;

export const BotaoConfirmarCancelamento = styled.a`
  ${({ theme }) => theme.tipografia.labelMd}
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.erro};
  color: ${({ theme }) => theme.cores.sobreErro};
  text-align: center;
  transition: opacity ${({ theme }) => theme.movimento.estado};

  &[aria-disabled='true'] {
    opacity: 0.6;
    cursor: not-allowed;
    pointer-events: none;
  }
`;

export const ModalResumo = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: ${({ theme }) => theme.espacos.md};
  text-align: left;
  border-radius: ${({ theme }) => theme.raios.xl};
  background: ${({ theme }) => theme.cores.superficieBaixa};
`;

export const ModalResumoLinha = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const ModalResumoRotulo = styled.span`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
  flex-shrink: 0;
`;

export const ModalResumoValor = styled.span`
  ${({ theme }) => theme.tipografia.labelMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
  text-align: right;
  font-variant-numeric: tabular-nums;
`;

export const BannerCancelado = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.sm} ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xl};
  background: ${({ theme }) => theme.cores.sucessoContainer};
  color: ${({ theme }) => theme.cores.sobreSucessoContainer};
`;

export const BannerTexto = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
`;

export const BannerAcoes = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.md};
`;

export const BannerLink = styled.a`
  ${({ theme }) => theme.tipografia.labelMd}
  color: ${({ theme }) => theme.cores.sobreSucessoContainer};
  text-decoration: underline;
`;

export const BannerFechar = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: 4px 8px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: transparent;
  color: ${({ theme }) => theme.cores.sobreSucessoContainer};

  &:hover {
    background: color-mix(in srgb, ${({ theme }) => theme.cores.sobreSucessoContainer} 10%, transparent);
  }
`;
