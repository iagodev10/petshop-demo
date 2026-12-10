import styled from 'styled-components';

export const Coluna = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.lg};
  padding-bottom: 136px;

  ${({ theme }) => theme.media.md} {
    padding-bottom: 108px;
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

export const BannerRemarcar = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  padding: ${({ theme }) => theme.espacos.sm} ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.lg};
  background: ${({ theme }) => theme.cores.avisoContainer};
  color: ${({ theme }) => theme.cores.sobreAvisoContainer};
`;

export const Cartao = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.sm};
`;

/* ---------- Pet ---------- */

export const PetLinha = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.md};
  padding-bottom: ${({ theme }) => theme.espacos.md};
  border-bottom: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
`;

export const Foto = styled.img`
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.raios.lg};
  background: ${({ theme }) => theme.cores.superficieMedia};
`;

export const FotoVazia = styled.div`
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.lg};
  background: ${({ theme }) => theme.cores.superficieMedia};
  color: ${({ theme }) => theme.cores.primaria};
`;

export const NomePet = styled.p`
  ${({ theme }) => theme.tipografia.titleLg}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const RacaPet = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

/* ---------- Linhas de resumo ---------- */

export const Linha = styled.div`
  ${({ theme }) => theme.tipografia.bodyMd}
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.md};
`;

export const Rotulo = styled.span`
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Valor = styled.span`
  ${({ theme }) => theme.tipografia.labelLg}
  text-align: right;
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const ListaServicos = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.xs};
  padding-top: ${({ theme }) => theme.espacos.md};
  border-top: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
`;

export const Preco = styled.span`
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
`;

/* ---------- Plano mensal ---------- */

export const Plano = styled.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.md};
  cursor: pointer;
  border-radius: ${({ theme }) => theme.raios.xl};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  border: 1px solid color-mix(in srgb, ${({ theme }) => theme.cores.primaria} 30%, transparent);
`;

export const PlanoEsquerda = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
  min-width: 0;
`;

export const Medalha = styled.span`
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
`;

export const PlanoTitulo = styled.p`
  ${({ theme }) => theme.tipografia.titleMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const PlanoTexto = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Caixa = styled.input`
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  cursor: pointer;
  accent-color: ${({ theme }) => theme.cores.primaria};
`;

/* ---------- Total e botão ---------- */

export const TotalLinha = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.md};
  padding-top: ${({ theme }) => theme.espacos.md};
  border-top: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
`;

export const TotalRotulo = styled.span`
  ${({ theme }) => theme.tipografia.titleLg}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const TotalValor = styled.span`
  ${({ theme }) => theme.tipografia.headlineMd}
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.cores.primaria};
`;

export const BarraFixa = styled.div`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 35;
  padding: 0 ${({ theme }) => theme.espacos.md} calc(12px + env(safe-area-inset-bottom));
  pointer-events: none;
`;

export const BarraInterna = styled.div`
  pointer-events: auto;
  max-width: ${({ theme }) => theme.larguraFoco};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 50%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.lg};

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: ${({ theme }) => theme.espacos.md};
    padding: ${({ theme }) => theme.espacos.md} ${({ theme }) => theme.espacos.lg};
  }
`;

export const ResumoBarra = styled.div`
  min-width: 0;
`;

export const RotuloBarra = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const ValorBarra = styled.p`
  ${({ theme }) => theme.tipografia.headlineSm}
  color: ${({ theme }) => theme.cores.primaria};
  font-variant-numeric: tabular-nums;
`;

export const BotaoConfirmar = styled.a`
  ${({ theme }) => theme.tipografia.labelLg}
  width: 100%;
  padding: 14px ${({ theme }) => theme.espacos.xl};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.espacos.sm};
  border: 0;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  transition: background ${({ theme }) => theme.movimento.estado},
    opacity ${({ theme }) => theme.movimento.estado};

  ${({ theme }) => theme.media.md} {
    width: auto;
    flex-shrink: 0;
  }

  &:hover {
    background: ${({ theme }) => theme.cores.primariaContainer};
  }

  &[aria-disabled='true'] {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }

  .material-symbols-outlined {
    font-size: 20px;
  }
`;

export const Erro = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  text-align: center;
  color: ${({ theme }) => theme.cores.erro};
`;

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  text-align: center;
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;