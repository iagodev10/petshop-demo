import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const ConteudoPrevia = styled.main`
  flex: 1;
  width: 100%;
  max-width: 540px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.espacos.lg} ${({ theme }) => theme.espacos.md} 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};
`;

export const CartaoWhatsapp = styled.section`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.raios.xxl};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
  background: ${({ theme }) => theme.cores.superficieBaixa};
  box-shadow: ${({ theme }) => theme.sombras.lg};
`;

export const TopoChat = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: 12px ${({ theme }) => theme.espacos.md};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
`;

export const AvatarLoja = styled.span`
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  color: ${({ theme }) => theme.cores.primaria};
`;

export const NomeLoja = styled.p`
  ${({ theme }) => theme.tipografia.titleMd}
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.xs};
  color: ${({ theme }) => theme.cores.sobrePrimaria};

  .material-symbols-outlined {
    font-size: 16px;
    color: ${({ theme }) => theme.cores.sobrePrimariaContainer};
  }
`;

export const StatusLoja = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobrePrimariaContainer};
`;

export const CorpoChat = styled.div`
  min-height: 340px;
  padding: ${({ theme }) => theme.espacos.md};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};
`;

export const EtiquetaDia = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  align-self: center;
  padding: 4px 12px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Balao = styled.div`
  max-width: 85%;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xxl};
  border-top-left-radius: ${({ theme }) => theme.raios.sm};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  box-shadow: ${({ theme }) => theme.sombras.sm};
`;

export const TextoMensagem = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const RodapeMensagem = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.espacos.xs};
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};

  span:first-child {
    ${({ theme }) => theme.tipografia.bodySm}
    font-variant-numeric: tabular-nums;
  }

  .material-symbols-outlined {
    font-size: 16px;
    color: ${({ theme }) => theme.cores.primaria};
  }
`;

export const AreaBotaoBalao = styled.div`
  padding-top: ${({ theme }) => theme.espacos.xs};
  border-top: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
`;

export const BotaoAgendar = styled(Link)`
  ${({ theme }) => theme.tipografia.labelMd}
  width: 100%;
  padding: 10px ${({ theme }) => theme.espacos.md};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.espacos.xs};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.primariaContainer};
  }

  .material-symbols-outlined {
    font-size: 18px;
  }
`;

export const LinkVoltar = styled(Link)`
  ${({ theme }) => theme.tipografia.labelMd}
  text-align: center;
  color: ${({ theme }) => theme.cores.primaria};

  &:hover {
    text-decoration: underline;
  }
`;

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  padding: ${({ theme }) => theme.espacos.xxl} 0;
  text-align: center;
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;
