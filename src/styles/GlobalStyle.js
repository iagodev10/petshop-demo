import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html {
    -webkit-text-size-adjust: 100%;
  }

  body {
    margin: 0;
    ${({ theme }) => theme.tipografia.bodyLg}
    background: ${({ theme }) => theme.cores.fundo};
    color: ${({ theme }) => theme.cores.sobreFundo};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Títulos usam a fonte display (Red Hat Display) */
  h1, h2, h3, h4 {
    margin: 0;
    font-family: ${({ theme }) => theme.fontes.titulo};
    color: ${({ theme }) => theme.cores.sobreFundo};
  }

  p { margin: 0; }

  a {
    color: inherit;
    text-decoration: none;
  }

  img {
    display: block;
    max-width: 100%;
  }

  button {
    font-family: inherit;
    cursor: pointer;
  }

  /* Ícones: Material Symbols (mesmo ajuste usado no HTML do Stitch) */
  .material-symbols-outlined {
    font-family: 'Material Symbols Outlined', sans-serif;
    font-weight: normal;
    font-style: normal;
    letter-spacing: normal;
    text-transform: none;
    display: inline-block;
    width: 1em;
    height: 1em;
    line-height: 1;
    box-sizing: content-box;
    overflow: hidden;
    white-space: nowrap;
    direction: ltr;
    vertical-align: middle;
    font-size: 24px;
    user-select: none;
    -webkit-font-smoothing: antialiased;
    font-feature-settings: 'liga';
    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
  }

  /* Valores em R$, horários e contadores com números alinhados */
  .tabular {
    font-variant-numeric: tabular-nums;
  }

  /* Foco visível para quem navega pelo teclado */
  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.cores.primaria};
    outline-offset: 2px;
  }

  /* Respeita quem desativou animações no sistema */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }
`;