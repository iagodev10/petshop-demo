import { Link } from 'react-router-dom';
import styled, { css } from 'styled-components';

// Aplica transparência numa cor do tema (ex.: 75% da cor, o resto transparente)
const mistura = (cor, porcentagem) =>
  `color-mix(in srgb, ${cor} ${porcentagem}%, transparent)`;

/* ---------- Cartão do hero ---------- */

export const Secao = styled.section`
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 460px;
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.primariaContainer};

  ${({ theme }) => theme.media.md} {
    min-height: 540px;
    padding: ${({ theme }) => theme.espacos.xxl};
  }
`;

/* Camada 1: foto de fundo, cobrindo o cartão inteiro */
export const Foto = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`;

/* Camada 2: degradê verde (escuro em cima e embaixo, claro no meio) */
export const Degrade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    ${({ theme }) => mistura(theme.cores.primaria, 75)},
    ${({ theme }) => mistura(theme.cores.primaria, 25)},
    ${({ theme }) => mistura(theme.cores.primaria, 90)}
  );
`;

/* ---------- Topo: etiquetas e título ---------- */

/* Camada 3: o conteúdo fica por cima da foto e do degradê */
export const Topo = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const Etiquetas = styled.div`
  display: flex;
  flex-wrap: wrap; /* se não couber lado a lado, a segunda desce */
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
`;

const estiloEtiqueta = css`
  ${({ theme }) => theme.tipografia.labelSm}
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.xs};
  padding: 4px 12px;
  border-radius: ${({ theme }) => theme.raios.pilula};

  .material-symbols-outlined {
    font-size: 14px;
  }
`;

export const EtiquetaLocal = styled.span`
  ${estiloEtiqueta}
  background: ${({ theme }) => mistura(theme.cores.superficieMaisBaixa, 90)};
  color: ${({ theme }) => theme.cores.primaria};
`;

export const EtiquetaLembrete = styled(Link)`
  ${estiloEtiqueta}
  background: ${({ theme }) => theme.cores.secundaria};
  color: ${({ theme }) => theme.cores.sobreSecundaria};
`;

export const Titulo = styled.h1`
  ${({ theme }) => theme.tipografia.displayXlMobile}
  line-height: 1;
  text-transform: uppercase;
  text-align: center;
  padding-top: ${({ theme }) => theme.espacos.sm};
  color: ${({ theme }) => theme.cores.sobrePrimaria};

  ${({ theme }) => theme.media.md} {
    ${({ theme }) => theme.tipografia.displayXl}
    line-height: 1;
  }
`;

/* ---------- Base: texto e botões ---------- */

export const Base = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.lg};
  padding-top: ${({ theme }) => theme.espacos.xxl};

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }
`;

export const Textos = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.xs};

  ${({ theme }) => theme.media.md} {
    max-width: 448px;
  }
`;

export const Chamada = styled.p`
  ${({ theme }) => theme.tipografia.headlineLgMobile}
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  text-wrap: balance;

  ${({ theme }) => theme.media.md} {
    ${({ theme }) => theme.tipografia.headlineLg}
  }
`;

export const Descricao = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobrePrimariaContainer};
  text-wrap: pretty;

  ${({ theme }) => theme.media.md} {
    ${({ theme }) => theme.tipografia.bodyLg}
  }
`;

export const Botoes = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const BotaoPrincipal = styled(Link)`
  ${({ theme }) => theme.tipografia.labelLg}
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: 8px 8px 8px ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  color: ${({ theme }) => theme.cores.primaria};
  box-shadow: ${({ theme }) => theme.sombras.sm};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieBaixa};
  }
`;

export const CirculoSeta = styled.span`
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};

  .material-symbols-outlined {
    font-size: 18px;
  }
`;

export const BotaoSecundario = styled(Link)`
  ${({ theme }) => theme.tipografia.labelLg}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => mistura(theme.cores.primaria, 80)};
  border: 1px solid ${({ theme }) => mistura(theme.cores.sobrePrimaria, 30)};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.primaria};
  }
`;