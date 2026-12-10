import styled, { css } from 'styled-components';

const estilosStatus = {
  concluido: css`
    background: ${({ theme }) => theme.cores.superficieMedia};
    color: ${({ theme }) => theme.cores.sobreFundo};
  `,
  em_atendimento: css`
    background: ${({ theme }) => theme.cores.avisoContainer};
    color: ${({ theme }) => theme.cores.sobreAvisoContainer};
  `,
  confirmado: css`
    background: ${({ theme }) => theme.cores.sucessoContainer};
    color: ${({ theme }) => theme.cores.sobreSucessoContainer};
  `,
  cancelado: css`
    background: ${({ theme }) => theme.cores.erroContainer};
    color: ${({ theme }) => theme.cores.sobreErroContainer};
  `,
};

export const Conteudo = styled.main`
  flex: 1;
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.espacos.lg} ${({ theme }) => theme.espacos.md} 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.lg};
`;

export const Topo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

export const DataExtenso = styled.p`
  ${({ theme }) => theme.tipografia.labelMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Titulo = styled.h1`
  ${({ theme }) => theme.tipografia.headlineLgMobile}
  color: ${({ theme }) => theme.cores.sobreFundo};

  ${({ theme }) => theme.media.md} {
    ${({ theme }) => theme.tipografia.headlineLg}
  }
`;

export const SeletorDia = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const BotaoDia = styled.button`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 60%, transparent);
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieBaixa};
  }
`;

export const EtiquetaDia = styled.span`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: ${({ theme }) => theme.espacos.sm} ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 60%, transparent);
  font-variant-numeric: tabular-nums;
`;

export const BotaoHoje = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: ${({ theme }) => theme.espacos.sm} ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.primaria};
  border: 1px solid ${({ theme }) => theme.cores.contornoSuave};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }
`;

export const BarraFiltros = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const Filtros = styled.div`
  display: inline-flex;
  padding: 4px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
`;

export const BotaoFiltro = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: 6px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $ativo }) => ($ativo ? theme.cores.primaria : 'transparent')};
  color: ${({ theme, $ativo }) =>
    $ativo ? theme.cores.sobrePrimaria : theme.cores.sobreSuperficieVariante};
`;

export const ResumoDia = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
  font-variant-numeric: tabular-nums;
`;

export const CartaoLista = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.sm};
`;

export const ItemAgenda = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  border: 2px solid
    ${({ theme, $emAndamento }) =>
      $emAndamento
        ? `color-mix(in srgb, ${theme.cores.primaria} 40%, transparent)`
        : 'transparent'};

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

export const Esquerda = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.md};
  min-width: 0;
`;

export const Hora = styled.span`
  ${({ theme }) => theme.tipografia.labelLg}
  width: 56px;
  flex-shrink: 0;
  color: ${({ theme }) => theme.cores.primaria};
  font-variant-numeric: tabular-nums;
`;

export const TituloPet = styled.p`
  ${({ theme }) => theme.tipografia.titleMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const DetalhePet = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Direita = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const BadgeStatus = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  width: fit-content;
  flex-shrink: 0;
  padding: 4px 12px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  ${({ $status }) => estilosStatus[$status] ?? estilosStatus.confirmado}
`;

export const BotaoAcao = styled.button`
  ${({ theme }) => theme.tipografia.labelSm}
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $primario, $perigo }) => {
    if ($primario) return theme.cores.primaria;
    if ($perigo) return theme.cores.erroContainer;
    return theme.cores.superficieMaisBaixa;
  }};
  color: ${({ theme, $primario, $perigo }) => {
    if ($primario) return theme.cores.sobrePrimaria;
    if ($perigo) return theme.cores.sobreErroContainer;
    return theme.cores.sobreFundo;
  }};
  border: 1px solid
    ${({ theme, $primario, $perigo }) => {
      if ($primario) return theme.cores.primaria;
      if ($perigo) return 'transparent';
      return theme.cores.contornoSuave;
    }};
  transition: opacity ${({ theme }) => theme.movimento.estado},
    background ${({ theme }) => theme.movimento.estado};

  &:hover:not(:disabled) {
    opacity: 0.9;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  padding: ${({ theme }) => theme.espacos.xl} 0;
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

export const ModalAcoes = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const BotaoManter = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  flex: 1;
  padding: 10px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const BotaoConfirmarCancelar = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  flex: 1;
  padding: 10px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.erro};
  color: ${({ theme }) => theme.cores.sobreErro};

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
