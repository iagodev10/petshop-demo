import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Coluna = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.lg};
`;

export const Cabecalho = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.espacos.xs};
`;

export const SeloAtiva = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.sucessoContainer};
  color: ${({ theme }) => theme.cores.sobreSucessoContainer};
`;

export const Titulo = styled.h1`
  ${({ theme }) => theme.tipografia.headlineLgMobile}
  color: ${({ theme }) => theme.cores.sobreFundo};

  ${({ theme }) => theme.media.md} {
    ${({ theme }) => theme.tipografia.headlineLg}
  }
`;

/* ---------- Seletor quando o tutor tem mais de 1 assinatura ---------- */

export const ListaPilulas = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const PilulaPet = styled(Link)`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: 8px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $ativa }) =>
    $ativa ? theme.cores.primaria : theme.cores.superficieMaisBaixa};
  color: ${({ theme, $ativa }) =>
    $ativa ? theme.cores.sobrePrimaria : theme.cores.sobreFundo};
  border: 1px solid
    ${({ theme, $ativa }) => ($ativa ? theme.cores.primaria : theme.cores.contornoSuave)};
`;

/* ---------- Card da assinatura ---------- */

export const Cartao = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.lg};
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
  box-shadow: ${({ theme }) => theme.sombras.sm};
`;

export const TopoPet = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.md};
`;

export const PetEsquerda = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.md};
`;

export const Foto = styled.img`
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMedia};
`;

export const FotoVazia = styled.div`
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMedia};
  color: ${({ theme }) => theme.cores.primaria};

  .material-symbols-outlined {
    font-size: 32px;
  }
`;

export const NomePet = styled.h2`
  ${({ theme }) => theme.tipografia.headlineSm}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const RacaPet = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const PrecoMensal = styled.p`
  ${({ theme }) => theme.tipografia.headlineSm}
  color: ${({ theme }) => theme.cores.primaria};
  font-variant-numeric: tabular-nums;
`;

/* ---------- Barra de progresso ---------- */

export const BlocoProgresso = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieBaixa};
`;

export const LinhaProgresso = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
  flex-wrap: wrap;
`;

export const RotuloUso = styled.span`
  ${({ theme }) => theme.tipografia.labelMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const ContagemUso = styled.span`
  ${({ theme }) => theme.tipografia.labelLg}
  color: ${({ theme }) => theme.cores.primaria};
  font-variant-numeric: tabular-nums;
`;

export const Trilha = styled.div`
  width: 100%;
  height: 12px;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieAlta};
`;

export const Preenchimento = styled.div`
  height: 100%;
  width: ${({ $percentual }) => `${$percentual}%`};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  transition: width ${({ theme }) => theme.movimento.entrada};
`;

export const RodapeProgresso = styled.div`
  ${({ theme }) => theme.tipografia.bodySm}
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.xs};
  padding-top: ${({ theme }) => theme.espacos.xs};
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
  font-variant-numeric: tabular-nums;
`;

/* ---------- Ações ---------- */

export const Acoes = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
  }
`;

export const BotaoPrincipal = styled(Link)`
  ${({ theme }) => theme.tipografia.labelLg}
  flex: 1;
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

export const BotaoSecundario = styled.button`
  ${({ theme }) => theme.tipografia.labelLg}
  padding: 14px ${({ theme }) => theme.espacos.lg};
  text-align: center;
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

export const PainelGerenciar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xl};
  background: ${({ theme }) => theme.cores.superficieBaixa};
`;

export const LinkTrocar = styled(Link)`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: 10px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  color: ${({ theme }) => theme.cores.primaria};
  border: 1px solid ${({ theme }) => theme.cores.contornoSuave};
`;

export const BotaoCancelar = styled.button`
  ${({ theme }) => theme.tipografia.labelMd}
  padding: 10px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.erroContainer};
  color: ${({ theme }) => theme.cores.sobreErroContainer};

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const Vazio = styled.section`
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

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyLg}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;
