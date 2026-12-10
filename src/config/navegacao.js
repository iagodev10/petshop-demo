// Links de navegação PÚBLICOS do site.
// O Layout lê estas listas para montar o menu do topo (desktop)
// e a barra inferior (celular). Para mudar o menu, edite só aqui.
//
// "icone" é o nome de um ícone do Material Symbols:
// https://fonts.google.com/icons
//
// ATENÇÃO: a área do dono (/admin) NÃO aparece em nenhuma lista de
// propósito. Ela não deve ser acessível por botões do site público.

// Caminho da área do dono (só para uso interno do código, nunca em menus)
export const CAMINHO_ADMIN = '/admin';

// Menu do topo (desktop, a partir de 1024px)
export const linksTopo = [
  { to: '/', label: 'Início' },
  { to: '/agenda', label: 'Agendar' },
  { to: '/pets', label: 'Meus pets' },
  { to: '/planos', label: 'Planos' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/galeria', label: 'Galeria' },
];

// Barra inferior (celular): 5 itens, com ícone e rótulo curto
export const linksBarraInferior = [
  { to: '/', label: 'Início', icone: 'home' },
  { to: '/agenda', label: 'Agendar', icone: 'calendar_month' },
  { to: '/pets', label: 'Pets', icone: 'pets' },
  { to: '/planos', label: 'Planos', icone: 'workspace_premium' },
  { to: '/catalogo', label: 'Loja', icone: 'shopping_bag' },
];

// Botões redondos do header
// Celular: conta, pedido e o botão de menu (que abre linksMenuRapido)
// Desktop: lembretes, conta e pedido
export const acoesHeader = {
  lembretes: { to: '/lembretes', label: 'Lembretes de banho', icone: 'notifications' },
  conta: { to: '/agendamentos', label: 'Minha conta e agendamentos', icone: 'person' },
  pedido: { to: '/pedido', label: 'Meu pedido', icone: 'shopping_bag' },
};

// Menu que abre no celular (botão de menu), com o que não cabe na barra.
// tipo 'whatsapp' = o Layout monta o link wa.me usando os dados de loja.js
export const linksMenuRapido = [
  { to: '/agendamentos', label: 'Agendamentos', icone: 'event_note' },
  { to: '/lembretes', label: 'Lembretes', icone: 'notifications' },
  { to: '/galeria', label: 'Galeria', icone: 'photo_library' },
  { tipo: 'whatsapp', label: 'Falar no WhatsApp', icone: 'chat' },
];

// Atalhos do rodapé
export const linksRodape = [
  { to: '/agendamentos', label: 'Meus agendamentos' },
  { to: '/pets', label: 'Meus pets' },
  { to: '/lembretes', label: 'Lembretes de banho' },
];