import { Link } from 'react-router-dom';
import styled, { css } from 'styled-components';

const estilosBadge = {
  ideal: css`
    background: ${({ theme }) => theme.cores.avisoContainer};
    color: ${({ theme }) => theme.cores.sobreAvisoContainer};
  `,
  atrasado: css`
    background: ${({ theme }) => theme.cores.secundariaContainer};
    color: ${({ theme }) => theme.cores.sobreSecundariaContainer};
  `,
  agendado: css`
    background: ${({ theme }) => theme.cores.sucessoContainer};
    color: ${({ theme }) => theme.cores.sobreSucessoContainer};
  `,
  em_dia: css`
    background: ${({ theme }) => theme.cores.superficieMedia};
    color: ${({ theme }) => theme.cores.sobreFundo};
  `,
  sem_registro: css`
    background: ${({ theme }) => theme.cores.secundariaContainer};
    color: ${({ theme }) => theme.cores.sobreSecundariaContainer};
  `,
};

export const ConteudoLembretes = styled.main`
  flex: 1;
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.espacos.lg} ${({ theme }) => theme.espacos.md} 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.lg};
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

export const Lista = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};
`;

export const Cartao = styled.article`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.sm};

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
    align-items: center;
  }
`;

export const Esquerda = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.md};
  min-width: 0;
`;

export const Foto = styled.img`
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMedia};
`;

export const FotoVazia = styled.div`
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMedia};
  color: ${({ theme }) => theme.cores.primaria};

  .material-symbols-outlined {
    font-size: 28px;
  }
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.xs};
  min-width: 0;
`;

export const LinhaTitulo = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const TituloCard = styled.h2`
  ${({ theme }) => theme.tipografia.titleLg}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const Badge = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  padding: 2px 10px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  ${({ $variante }) => estilosBadge[$variante] ?? estilosBadge.em_dia}
`;

export const Detalhe = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
  font-variant-numeric: tabular-nums;
`;

export const BotaoEnviar = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.espacos.xs};
  padding: 12px ${({ theme }) => theme.espacos.lg};
  flex-shrink: 0;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.primaria : theme.cores.superficieBaixa};
  color: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.sobrePrimaria : theme.cores.sobreFundo};
  border: ${({ theme, $destaque }) =>
    $destaque
      ? '1px solid transparent'
      : `1px solid color-mix(in srgb, ${theme.cores.contornoSuave} 60%, transparent)`};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme, $destaque }) =>
      $destaque ? theme.cores.primariaContainer : theme.cores.superficieMedia};
  }

  .material-symbols-outlined {
    font-size: 18px;
  }
`;

export const BotaoAgenda = styled(Link)`
  ${({ theme }) => theme.tipografia.labelMd}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px ${({ theme }) => theme.espacos.lg};
  flex-shrink: 0;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }
`;

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  padding: ${({ theme }) => theme.espacos.xxl} 0;
  text-align: center;
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

/* ---------- Modal de prévia da mensagem ---------- */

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
  max-width: 420px;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  box-shadow: ${({ theme }) => theme.sombras.lg};
`;

export const ModalTopo = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const ModalTitulo = styled.h2`
  ${({ theme }) => theme.tipografia.headlineSm}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const BotaoFecharModal = styled.button`
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const CaixaMensagem = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  padding: ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xl};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
  white-space: pre-line;
`;

export const ModalAcoes = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
  }
`;

export const BotaoCopiar = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  flex: 1;
  padding: 12px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const BotaoWhatsapp = styled.a`
  ${({ theme }) => theme.tipografia.labelMd}
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.espacos.xs};
  padding: 12px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.whatsapp};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
`;
