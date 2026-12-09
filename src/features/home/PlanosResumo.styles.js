import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Secao = styled.section`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.espacos.lg};
  padding: ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieBaixa};

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: ${({ theme }) => theme.espacos.xxl};
  }
`;

export const Conteudo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};

  ${({ theme }) => theme.media.md} {
    max-width: 576px;
  }
`;

export const LinhaEtiqueta = styled.div`
  display: flex;
  flex-wrap: wrap; /* a faixa terracota desce se não couber ao lado */
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
`;

export const Etiqueta = styled.p`
  ${({ theme }) => theme.tipografia.labelMd}
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;

export const Selo = styled.span`
  ${({ theme }) => theme.tipografia.labelSm}
  padding: 4px 12px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.secundaria};
  color: ${({ theme }) => theme.cores.sobreSecundaria};
`;

export const Titulo = styled.h2`
  ${({ theme }) => theme.tipografia.headlineLgMobile}
  color: ${({ theme }) => theme.cores.sobreFundo};
  text-wrap: balance;

  ${({ theme }) => theme.media.md} {
    ${({ theme }) => theme.tipografia.headlineLg}
  }
`;

export const Descricao = styled.p`
  ${({ theme }) => theme.tipografia.bodyMd}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
  text-wrap: pretty;
`;

export const Botao = styled(Link)`
  ${({ theme }) => theme.tipografia.labelLg}
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: 8px 8px 8px ${({ theme }) => theme.espacos.lg};
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.primariaContainer};
  }
`;

export const CirculoSeta = styled.span`
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  color: ${({ theme }) => theme.cores.primaria};

  .material-symbols-outlined {
    font-size: 18px;
  }
`;