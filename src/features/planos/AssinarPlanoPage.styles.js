import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Coluna = styled.div`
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

export const CartaoSecao = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 40%, transparent);
`;

export const TopoSecao = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
  flex-wrap: wrap;
`;

export const TituloSecao = styled.h2`
  ${({ theme }) => theme.tipografia.titleMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const SeloEconomia = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  padding: 4px 12px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.secundaria};
  color: ${({ theme }) => theme.cores.sobreSecundaria};
  font-variant-numeric: tabular-nums;
`;

/* ---------- Seleção do pet ---------- */

export const GradePets = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.espacos.sm};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const BotaoPet = styled.button`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.md};
  text-align: left;
  border-radius: ${({ theme }) => theme.raios.xxl};
  /* Espessura sempre 2px para não deslocar o layout ao alternar seleção */
  border: 2px solid
    ${({ theme, $selecionado }) =>
      $selecionado
        ? theme.cores.primaria
        : `color-mix(in srgb, ${theme.cores.contornoSuave} 50%, transparent)`};
  background: ${({ theme, $selecionado }) =>
    $selecionado ? theme.cores.superficieBaixa : theme.cores.superficieMaisBaixa};
  transition: border-color ${({ theme }) => theme.movimento.estado},
    background ${({ theme }) => theme.movimento.estado};
`;

export const FotoPet = styled.img`
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.raios.xl};
  background: ${({ theme }) => theme.cores.superficieMedia};
`;

export const FotoPetVazia = styled.div`
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.xl};
  background: ${({ theme }) => theme.cores.superficieMedia};
  color: ${({ theme }) => theme.cores.primaria};

  .material-symbols-outlined {
    font-size: 24px;
  }
`;

export const NomePet = styled.p`
  ${({ theme }) => theme.tipografia.titleMd}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const PortePet = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const NotaSubstituicao = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  padding: ${({ theme }) => theme.espacos.sm} ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.md};
  background: ${({ theme }) => theme.cores.avisoContainer};
  color: ${({ theme }) => theme.cores.sobreAvisoContainer};
`;

/* ---------- Resumo do plano ---------- */

export const ResumoPlano = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.md};
  padding: ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.md};
  background: ${({ theme }) => theme.cores.superficieBaixa};
`;

export const PlanoNome = styled.p`
  ${({ theme }) => theme.tipografia.titleLg}
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const PlanoSub = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const PlanoValor = styled.p`
  ${({ theme }) => theme.tipografia.headlineMd}
  flex-shrink: 0;
  color: ${({ theme }) => theme.cores.primaria};
  font-variant-numeric: tabular-nums;
`;

/* ---------- Forma de pagamento ---------- */

export const GradePagamento = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const BotaoPagamento = styled.button`
  ${({ theme }) => theme.tipografia.labelLg}
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.espacos.xs};
  padding: 14px ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xxl};
  border: 2px solid
    ${({ theme, $selecionado }) =>
      $selecionado ? theme.cores.primaria : theme.cores.contornoSuave};
  background: ${({ theme, $selecionado }) =>
    $selecionado ? theme.cores.superficieBaixa : theme.cores.superficieMaisBaixa};
  color: ${({ theme, $selecionado }) =>
    $selecionado ? theme.cores.primaria : theme.cores.sobreFundo};
  transition: border-color ${({ theme }) => theme.movimento.estado},
    background ${({ theme }) => theme.movimento.estado};

  .material-symbols-outlined {
    font-size: 20px;
  }
`;

export const BotaoConfirmar = styled.button`
  ${({ theme }) => theme.tipografia.labelLg}
  width: 100%;
  padding: ${({ theme }) => theme.espacos.md} ${({ theme }) => theme.espacos.xl};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.cores.primariaContainer};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const LinkCadastrarPet = styled(Link)`
  ${({ theme }) => theme.tipografia.labelLg}
  align-self: flex-start;
  padding: 10px ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
`;

export const Erro = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  padding: ${({ theme }) => theme.espacos.sm} ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.md};
  background: ${({ theme }) => theme.cores.erroContainer};
  color: ${({ theme }) => theme.cores.sobreErroContainer};
`;

export const Aviso = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;
