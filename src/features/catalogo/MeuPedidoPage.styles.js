import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Pagina = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.lg};
`;

export const Cabecalho = styled.div`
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

export const Subtitulo = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Lista = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const ItemCartao = styled.article`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.sm};

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

export const InfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.md};
  min-width: 0;
`;

export const Foto = styled.img`
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  border-radius: ${({ theme }) => theme.raios.xl};
  object-fit: cover;
  background: ${({ theme }) => theme.cores.superficieBaixa};
`;

export const FotoVazia = styled.div`
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.xl};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.primaria};

  .material-symbols-outlined {
    font-size: 28px;
  }
`;

export const NomeItem = styled.h2`
  ${({ theme }) => theme.tipografia.titleMd}
  color: ${({ theme }) => theme.cores.sobreFundo};

  a:hover {
    text-decoration: underline;
  }
`;

export const PrecoUnitario = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
  font-variant-numeric: tabular-nums;
`;

export const ControlesItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};

  ${({ theme }) => theme.media.md} {
    justify-content: flex-end;
    flex-shrink: 0;
  }
`;

export const ControleQuantidade = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 60%, transparent);
`;

export const BotaoQtd = styled.button`
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  color: ${({ theme }) => theme.cores.sobreFundo};
  font-weight: 600;
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }
`;

export const ValorQtd = styled.span`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: 0 ${({ theme }) => theme.espacos.sm};
  font-variant-numeric: tabular-nums;
`;

export const SubtotalItem = styled.span`
  ${({ theme }) => theme.tipografia.headlineSm}
  color: ${({ theme }) => theme.cores.primaria};
  font-variant-numeric: tabular-nums;
`;

export const CartaoResumo = styled.section`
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

export const Linha = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.md};
`;

export const RotuloLinha = styled.span`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const ValorLinha = styled.span`
  ${({ theme }) => theme.tipografia.labelLg}
  color: ${({ theme, $sucesso }) =>
    $sucesso ? theme.cores.sucesso : theme.cores.sobreFundo};
  font-variant-numeric: tabular-nums;
`;

export const LinhaTotal = styled(Linha)`
  padding-top: ${({ theme }) => theme.espacos.md};
  border-top: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
`;

export const RotuloTotal = styled.span`
  ${({ theme }) => theme.tipografia.titleLg}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const ValorTotal = styled.span`
  ${({ theme }) => theme.tipografia.headlineMd}
  color: ${({ theme }) => theme.cores.primaria};
  font-variant-numeric: tabular-nums;
`;

export const BotaoWhatsapp = styled.button`
  ${({ theme }) => theme.tipografia.labelLg}
  width: 100%;
  padding: ${({ theme }) => theme.espacos.md} ${({ theme }) => theme.espacos.xl};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.espacos.sm};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.primariaContainer};
  }

  .material-symbols-outlined {
    font-size: 20px;
  }
`;

export const CartaoVazio = styled.section`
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
  box-shadow: ${({ theme }) => theme.sombras.sm};
`;

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
  text-align: center;
`;

export const BotaoExplorar = styled(Link)`
  ${({ theme }) => theme.tipografia.labelLg}
  padding: 12px ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.primariaContainer};
  }
`;

export const BotaoContinuar = styled(Link)`
  ${({ theme }) => theme.tipografia.labelMd}
  width: 100%;
  padding: 12px ${({ theme }) => theme.espacos.lg};
  text-align: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }
`;
