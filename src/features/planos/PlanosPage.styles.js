import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Pagina = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.xl};
`;

export const Cabecalho = styled.header`
  max-width: 672px;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const Etiqueta = styled.p`
  ${({ theme }) => theme.tipografia.labelMd}
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.cores.secundaria};
`;

export const Titulo = styled.h1`
  ${({ theme }) => theme.tipografia.displayLgMobile}
  color: ${({ theme }) => theme.cores.sobreFundo};

  ${({ theme }) => theme.media.md} {
    ${({ theme }) => theme.tipografia.displayLg}
  }
`;

export const Subtitulo = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const BlocoPorte = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const RotuloPorte = styled.span`
  ${({ theme }) => theme.tipografia.labelMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const AbasPorte = styled.div`
  display: inline-flex;
  padding: 4px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
`;

export const BotaoPorte = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: 8px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $ativo }) => ($ativo ? theme.cores.primaria : 'transparent')};
  color: ${({ theme, $ativo }) =>
    $ativo ? theme.cores.sobrePrimaria : theme.cores.sobreSuperficieVariante};
  transition: background ${({ theme }) => theme.movimento.estado},
    color ${({ theme }) => theme.movimento.estado};
`;

/* ---------- Grade dos 3 planos ---------- */

export const GradePlanos = styled.section`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.espacos.lg};
  align-items: stretch;

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const CartaoPlano = styled.article`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.lg};
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.primaria : theme.cores.superficieMaisBaixa};
  color: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.sobrePrimaria : theme.cores.sobreFundo};
  border: ${({ theme, $destaque }) =>
    $destaque
      ? '1px solid transparent'
      : `1px solid color-mix(in srgb, ${theme.cores.contornoSuave} 40%, transparent)`};
  box-shadow: ${({ theme, $destaque }) => ($destaque ? theme.sombras.lg : theme.sombras.sm)};
`;

export const CorpoPlano = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};
`;

export const TopoPlano = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.xs};
  flex-wrap: wrap;
`;

export const NomePlano = styled.h2`
  ${({ theme }) => theme.tipografia.headlineMd}
  color: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.sobrePrimaria : theme.cores.sobreFundo};
`;

export const SeloEscolha = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  padding: 4px 12px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.secundaria};
  color: ${({ theme }) => theme.cores.sobreSecundaria};
`;

export const SeloEconomia = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  padding: 4px 12px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  font-variant-numeric: tabular-nums;
  background: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.primariaContainer : theme.cores.sucessoContainer};
  color: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.sobrePrimariaContainer : theme.cores.sobreSucessoContainer};
`;

export const PrecoAvulso = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  text-decoration: line-through;
  font-variant-numeric: tabular-nums;
  color: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.sobrePrimariaContainer : theme.cores.sobreSuperficieVariante};
`;

export const PrecoPrincipal = styled.p`
  ${({ theme }) => theme.tipografia.headlineLgMobile}
  font-variant-numeric: tabular-nums;
  color: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.sobrePrimaria : theme.cores.primaria};
`;

export const UnidadeMes = styled.span`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.sobrePrimariaContainer : theme.cores.sobreSuperficieVariante};
`;

export const Beneficios = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const Beneficio = styled.li`
  ${({ theme }) => theme.tipografia.bodyMd}
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.xs};
  color: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.sobrePrimaria : theme.cores.sobreFundo};

  .material-symbols-outlined {
    font-size: 18px;
    flex-shrink: 0;
    color: ${({ theme, $destaque }) =>
      $destaque ? theme.cores.sobrePrimariaContainer : theme.cores.primaria};
  }
`;

export const BotaoAssinar = styled(Link)`
  ${({ theme }) => theme.tipografia.labelLg}
  width: 100%;
  padding: 14px ${({ theme }) => theme.espacos.lg};
  text-align: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.superficieMaisBaixa : theme.cores.superficieBaixa};
  color: ${({ theme, $destaque }) =>
    $destaque ? theme.cores.primaria : theme.cores.sobreFundo};
  border: ${({ theme, $destaque }) =>
    $destaque
      ? '1px solid transparent'
      : `1px solid color-mix(in srgb, ${theme.cores.contornoSuave} 60%, transparent)`};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme, $destaque }) =>
      $destaque ? theme.cores.superficieBaixa : theme.cores.superficieMedia};
  }
`;

/* ---------- Perguntas frequentes ---------- */

export const SecaoFaq = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieBaixa};

  ${({ theme }) => theme.media.md} {
    padding: ${({ theme }) => theme.espacos.xxl};
  }
`;

export const TituloFaq = styled.h2`
  ${({ theme }) => theme.tipografia.headlineMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const GradeFaq = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.espacos.md};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const CartaoFaq = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.xs};
  padding: ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
`;

export const Pergunta = styled.h3`
  ${({ theme }) => theme.tipografia.titleMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const Resposta = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const LinkAssinatura = styled(Link)`
  color: ${({ theme }) => theme.cores.primaria};
  font-weight: 600;
  text-decoration: underline;
`;
