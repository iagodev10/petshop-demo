import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Conteudo = styled.main`
  flex: 1;
  width: 100%;
  max-width: ${({ theme }) => theme.larguraMaxima};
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

export const Referencia = styled.p`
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

export const BotaoAgenda = styled(Link)`
  ${({ theme }) => theme.tipografia.labelLg}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.espacos.xs};
  padding: 12px ${({ theme }) => theme.espacos.lg};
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

/* ---------- KPIs ---------- */

export const GradeKpis = styled.section`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.espacos.md};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const CardKpi = styled.article`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.xs};
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.primaria : theme.cores.superficieMaisBaixa};
  color: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.sobrePrimaria : theme.cores.sobreFundo};
  border: 1px solid
    ${({ theme, $destaque }) =>
      $destaque
        ? theme.cores.primaria
        : `color-mix(in srgb, ${theme.cores.contornoSuave} 40%, transparent)`};
  box-shadow: ${({ theme, $destaque }) => ($destaque ? 'none' : theme.sombras.sm)};
`;

export const RotuloKpi = styled.span`
  ${({ theme }) => theme.tipografia.labelMd}
  color: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.sobrePrimariaContainer : theme.cores.sobreSuperficieVariante};
`;

export const ValorKpi = styled.p`
  ${({ theme }) => theme.tipografia.headlineLgMobile}
  font-variant-numeric: tabular-nums;
`;

export const DetalheKpi = styled.span`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme, $tom }) => {
    if ($tom === 'destaque') return theme.cores.sobrePrimariaContainer;
    if ($tom === 'sucesso') return theme.cores.sucesso;
    return theme.cores.sobreSuperficieVariante;
  }};
`;

/* ---------- Painéis inferiores ---------- */

export const GradePaineis = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.espacos.lg};

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const Painel = styled.section`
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

export const CabecalhoPainel = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const TituloPainel = styled.h2`
  ${({ theme }) => theme.tipografia.headlineSm}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const LinkPainel = styled(Link)`
  ${({ theme }) => theme.tipografia.labelMd}
  color: ${({ theme }) => theme.cores.primaria};

  &:hover {
    text-decoration: underline;
  }
`;

export const ListaLinhas = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const LinhaItem = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xl};
  background: ${({ theme }) => theme.cores.superficieBaixa};
`;

export const EsquerdaHorario = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
  min-width: 0;
`;

export const Hora = styled.span`
  ${({ theme }) => theme.tipografia.labelLg}
  color: ${({ theme }) => theme.cores.primaria};
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
`;

export const TituloItem = styled.p`
  ${({ theme }) => theme.tipografia.titleMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const SubtituloItem = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const SubtituloLembrete = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.secundaria : theme.cores.sobreSuperficieVariante};
`;

export const SeloStatus = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  padding: 4px 10px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $ativo }) =>
    $ativo ? theme.cores.avisoContainer : theme.cores.superficieMedia};
  color: ${({ theme, $ativo }) =>
    $ativo ? theme.cores.sobreAvisoContainer : theme.cores.sobreFundo};
`;

export const DireitaHorario = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const BotaoAcaoAdmin = styled.button`
  ${({ theme }) => theme.tipografia.labelSm}
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $primario }) =>
    $primario ? theme.cores.primaria : theme.cores.superficieMaisBaixa};
  color: ${({ theme, $primario }) =>
    $primario ? theme.cores.sobrePrimaria : theme.cores.sobreFundo};
  border: 1px solid
    ${({ theme, $primario }) =>
      $primario ? theme.cores.primaria : theme.cores.contornoSuave};
  transition: background ${({ theme }) => theme.movimento.estado},
    opacity ${({ theme }) => theme.movimento.estado};

  &:hover:not(:disabled) {
    background: ${({ theme, $primario }) =>
      $primario ? theme.cores.primariaContainer : theme.cores.superficieMedia};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const VazioPainel = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  padding: ${({ theme }) => theme.espacos.md} 0;
  text-align: center;
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const BotaoWhatsapp = styled(Link)`
  ${({ theme }) => theme.tipografia.labelSm}
  padding: 8px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.primaria : theme.cores.superficieMaisBaixa};
  color: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.sobrePrimaria : theme.cores.sobreFundo};
  border: 1px solid
    ${({ theme, $destaque }) =>
      $destaque ? theme.cores.primaria : theme.cores.contornoSuave};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme, $destaque }) =>
      $destaque ? theme.cores.primariaContainer : theme.cores.superficieMedia};
  }
`;

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  padding: ${({ theme }) => theme.espacos.xxl} 0;
  text-align: center;
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;
