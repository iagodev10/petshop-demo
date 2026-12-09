import styled from 'styled-components';

// Cada "tom" é um par de cores do tema: cor do círculo e cor do ícone
const tons = (cores) => ({
  primaria: { fundo: cores.primariaContainer, icone: cores.sobrePrimariaContainer },
  secundaria: { fundo: cores.secundariaContainer, icone: cores.sobreSecundariaContainer },
  sucesso: { fundo: cores.sucessoContainer, icone: cores.sobreSucessoContainer },
  neutro: { fundo: cores.superficieMedia, icone: cores.sobreFundo },
});

/* Grade de 2 colunas no celular e 4 no tablet/desktop */
export const Secao = styled.section`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.espacos.md};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

export const Cartao = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: ${({ theme }) => theme.espacos.md};
  border-radius: ${({ theme }) => theme.raios.xxl};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid
    color-mix(in srgb, ${({ theme }) => theme.cores.contornoSuave} 30%, transparent);
`;

export const CirculoIcone = styled.span`
  width: 40px;
  height: 40px;
  flex-shrink: 0; /* o círculo nunca é espremido pelo texto */
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme, $tom }) => tons(theme.cores)[$tom].fundo};
  color: ${({ theme, $tom }) => tons(theme.cores)[$tom].icone};
`;

export const Textos = styled.div`
  min-width: 0; /* permite o texto quebrar em duas linhas */
`;

export const Valor = styled.p`
  ${({ theme }) => theme.tipografia.headlineSm}
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.cores.sobreFundo};
`;

export const Rotulo = styled.p`
  ${({ theme }) => theme.tipografia.bodySm}
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
`;