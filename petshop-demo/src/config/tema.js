// Tokens do design system (vindos do Stitch).
// Tudo que é visual fica aqui: para trocar a identidade de um cliente, edite este arquivo.

const cores = {
    // Verde-floresta: botões principais, estados ativos, elementos de confiança
    primaria: '#012D1D', // primary
    sobrePrimaria: '#FFFFFF', // on-primary
    primariaContainer: '#1B4332', // primary-container
    sobrePrimariaContainer: '#CFFBE2', // on-primary-container
    primariaInversa: '#A5D0B9', // inverse-primary
  
    // Terracota: selos ("Mais escolhido", "Você economiza"), contador do carrinho
    secundaria: '#AA3608', // secondary
    sobreSecundaria: '#FFFFFF', // on-secondary
    secundariaContainer: '#FFDBD0', // secondary-container
    sobreSecundariaContainer: '#5E1700', // on-secondary-container
  
    terciaria: '#401B1B', // tertiary
    sobreTerciaria: '#FFFFFF', // on-tertiary
    terciariaContainer: '#FFDAD8', // tertiary-container
    sobreTerciariaContainer: '#4C2524', // on-tertiary-container
  
    // Estados
    sucesso: '#156C3B', // success
    sobreSucesso: '#FFFFFF', // on-success
    sucessoContainer: '#D4F5DF', // success-container
    sobreSucessoContainer: '#0A381D', // on-success-container
  
    aviso: '#A35200', // warning
    sobreAviso: '#FFFFFF', // on-warning
    avisoContainer: '#FFE8CC', // warning-container
    sobreAvisoContainer: '#4D2600', // on-warning-container
  
    erro: '#BA1A1A', // error
    sobreErro: '#FFFFFF', // on-error
    erroContainer: '#FFDAD6', // error-container
    sobreErroContainer: '#93000A', // on-error-container
  
    whatsapp: '#128C7E', // whatsapp
    sobreWhatsapp: '#121212', // on-whatsapp
  
    // Fundos e superfícies (a regra 60-30-10: o 60% e o 30%)
    fundo: '#F9FAF6', // background / surface (60%)
    sobreFundo: '#1A1C1A', // on-background / on-surface
    superficieMaisBaixa: '#FFFFFF', // surface-container-lowest (cards)
    superficieBaixa: '#F3F4F1', // surface-container-low
    superficieMedia: '#EEEEEB', // surface-container
    superficieAlta: '#E8E8E5', // surface-container-high
    superficieMaisAlta: '#E2E3E0', // surface-container-highest
    superficieVariante: '#DDE4DE', // surface-variant
    sobreSuperficieVariante: '#414844', // on-surface-variant (texto secundário)
  
    // Linhas e bordas
    contorno: '#717973', // outline
    contornoSuave: '#C1C8C2', // outline-variant
  
    // Superfície escura (snackbars, avisos)
    inversa: '#2F312F', // inverse-surface
    sobreInversa: '#F0F1EE', // inverse-on-surface
  };
  
  const fontes = {
    titulo: "'Red Hat Display', system-ui, sans-serif",
    corpo: "'Instrument Sans', system-ui, sans-serif",
  };
  
  // Cada estilo é um objeto de CSS, e o styled-components aceita usar direto:
  //   ${({ theme }) => theme.tipografia.headlineMd}
  const tipografia = {
    displayXl: { fontFamily: fontes.titulo, fontSize: '72px', fontWeight: 900, lineHeight: '72px', letterSpacing: '-2px' },
    displayXlMobile: { fontFamily: fontes.titulo, fontSize: '32px', fontWeight: 900, lineHeight: '34px', letterSpacing: '-1px' },
    displayLg: { fontFamily: fontes.titulo, fontSize: '48px', fontWeight: 800, lineHeight: '52px', letterSpacing: '-1.2px' },
    displayLgMobile: { fontFamily: fontes.titulo, fontSize: '30px', fontWeight: 800, lineHeight: '34px', letterSpacing: '-0.6px' },
    headlineLg: { fontFamily: fontes.titulo, fontSize: '36px', fontWeight: 800, lineHeight: '42px', letterSpacing: '-0.5px' },
    headlineLgMobile: { fontFamily: fontes.titulo, fontSize: '26px', fontWeight: 800, lineHeight: '30px', letterSpacing: '-0.4px' },
    headlineMd: { fontFamily: fontes.titulo, fontSize: '24px', fontWeight: 700, lineHeight: '30px', letterSpacing: '-0.3px' },
    headlineSm: { fontFamily: fontes.titulo, fontSize: '20px', fontWeight: 700, lineHeight: '26px', letterSpacing: '-0.2px' },
  
    titleLg: { fontFamily: fontes.corpo, fontSize: '18px', fontWeight: 600, lineHeight: '24px', letterSpacing: '-0.1px' },
    titleMd: { fontFamily: fontes.corpo, fontSize: '16px', fontWeight: 600, lineHeight: '22px', letterSpacing: '0px' },
  
    bodyLg: { fontFamily: fontes.corpo, fontSize: '16px', fontWeight: 400, lineHeight: '24px', letterSpacing: '0px' },
    bodyMd: { fontFamily: fontes.corpo, fontSize: '14px', fontWeight: 400, lineHeight: '20px', letterSpacing: '0px' },
    bodySm: { fontFamily: fontes.corpo, fontSize: '12px', fontWeight: 500, lineHeight: '16px', letterSpacing: '0.1px' },
  
    labelLg: { fontFamily: fontes.corpo, fontSize: '14px', fontWeight: 600, lineHeight: '20px', letterSpacing: '0.1px' },
    labelMd: { fontFamily: fontes.corpo, fontSize: '12px', fontWeight: 600, lineHeight: '16px', letterSpacing: '0.2px' },
    labelSm: { fontFamily: fontes.corpo, fontSize: '11px', fontWeight: 600, lineHeight: '14px', letterSpacing: '0.3px' },
  };
  
  const raios = {
    sm: '8px',
    padrao: '16px',
    md: '16px',
    lg: '20px',
    xl: '24px', // cards
    xxl: '32px', // herói e modais
    pilula: '9999px', // botões, tags, menu
  };
  
  const espacos = {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
    secao: '56px',
  };
  
  const sombras = {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
  };
  
  const movimento = {
    estado: '150ms ease-out',
    entrada: '250ms cubic-bezier(0.2, 0, 0, 1)',
    saida: '150ms cubic-bezier(0.3, 0, 1, 1)',
  };
  
  // Mobile-first: o CSS base é do celular e os breakpoints só ACRESCENTAM.
  // Uso: ${({ theme }) => theme.media.lg} { ... }
  const breakpoints = {
    md: '768px',
    lg: '1024px',
  };
  
  const media = {
    md: `@media (min-width: ${breakpoints.md})`,
    lg: `@media (min-width: ${breakpoints.lg})`,
  };
  
  export const tema = {
    cores,
    fontes,
    tipografia,
    raios,
    espacos,
    sombras,
    movimento,
    breakpoints,
    media,
    larguraMaxima: '1200px',
  };