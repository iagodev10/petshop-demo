import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import styled, { css } from 'styled-components';
import { loja } from '../../config/loja';
import {
  linksTopo,
  linksBarraInferior,
  acoesHeader,
  linksMenuRapido,
  linksRodape,
} from '../../config/navegacao';

import { usePedido } from '../../features/catalogo/PedidoContext';

const linkWhatsapp = `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(
  `Olá! Vim pelo site da ${loja.nome}.`
)}`;

// Atalho para desenhar um ícone do Material Symbols
const Icone = ({ nome }) => (
  <span className="material-symbols-outlined" aria-hidden="true">
    {nome}
  </span>
);

/* ---------- Estrutura da página ---------- */

const Pagina = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  /* espaço para a barra inferior não cobrir o conteúdo no celular */
  padding-bottom: 96px;

  ${({ theme }) => theme.media.lg} {
    padding-bottom: 0;
  }
`;

const Principal = styled.main`
  flex: 1;
  width: 100%;
  max-width: ${({ theme }) => theme.larguraMaxima};
  margin: 0 auto;
  padding: ${({ theme }) => theme.espacos.lg} ${({ theme }) => theme.espacos.md}
    ${({ theme }) => theme.espacos.xxl};
`;

/* ---------- Header (pílula flutuante) ---------- */

const Cabecalho = styled.header`
  position: sticky;
  top: 12px;
  z-index: 40;
  padding: 0 ${({ theme }) => theme.espacos.md};
`;

const Pilula = styled.div`
  max-width: ${({ theme }) => theme.larguraMaxima};
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.espacos.sm};
  padding: 8px 16px;
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid ${({ theme }) => theme.cores.contornoSuave};
  border-radius: ${({ theme }) => theme.raios.pilula};
  box-shadow: ${({ theme }) => theme.sombras.sm};

  ${({ theme }) => theme.media.lg} {
    padding: 10px 24px;
  }
`;

const Marca = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
  font-family: ${({ theme }) => theme.fontes.titulo};
  font-weight: 900;
  font-size: 20px;
  letter-spacing: -0.5px;
  color: ${({ theme }) => theme.cores.primaria};
`;

const LogoCirculo = styled.span`
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};

  .material-symbols-outlined {
    font-size: 20px;
  }
`;

/* Menu de links do topo: só aparece no desktop */
const NavTopo = styled.nav`
  display: none;

  ${({ theme }) => theme.media.lg} {
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.espacos.xs};
  }

  a {
    ${({ theme }) => theme.tipografia.labelMd}
    padding: 8px 16px;
    border-radius: ${({ theme }) => theme.raios.pilula};
    color: ${({ theme }) => theme.cores.sobreFundo};
    transition: background ${({ theme }) => theme.movimento.estado};
  }
  a:hover {
    background: ${({ theme }) => theme.cores.superficieBaixa};
  }
  a.active {
    background: ${({ theme }) => theme.cores.primaria};
    color: ${({ theme }) => theme.cores.sobrePrimaria};
  }
`;

const Acoes = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};
`;

/* Estilo comum dos botões redondos (conta, pedido, lembretes, menu) */
const estiloBotaoIcone = css`
  position: relative;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};
  transition: background ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieMedia};
  }
`;

const BotaoLink = styled(Link)`
  ${estiloBotaoIcone}
`;

/* Lembretes: só no desktop (no celular fica no menu) */
const BotaoLembretes = styled(BotaoLink)`
  display: none;

  ${({ theme }) => theme.media.lg} {
    display: flex;
  }
`;

/* Botão que abre o menu: só no celular */
const BotaoMenu = styled.button`
  ${estiloBotaoIcone}

  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`;

const Contador = styled.span`
  position: absolute;
  top: -2px;
  right: -2px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.secundaria};
  color: ${({ theme }) => theme.cores.sobreSecundaria};
  font-size: 10px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
`;

/* ---------- Menu rápido (abre no celular) ---------- */

const MenuRapido = styled.div`
  max-width: ${({ theme }) => theme.larguraMaxima};
  margin: ${({ theme }) => theme.espacos.sm} auto 0;
  padding: ${({ theme }) => theme.espacos.md};
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.espacos.sm};
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid ${({ theme }) => theme.cores.contornoSuave};
  border-radius: ${({ theme }) => theme.raios.xl};
  box-shadow: ${({ theme }) => theme.sombras.lg};

  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`;

const estiloItemMenu = css`
  ${({ theme }) => theme.tipografia.labelMd}
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.xs};
  padding: 12px 16px;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.superficieBaixa};
  color: ${({ theme }) => theme.cores.sobreFundo};

  .material-symbols-outlined {
    font-size: 20px;
  }
  &.active {
    background: ${({ theme }) => theme.cores.primaria};
    color: ${({ theme }) => theme.cores.sobrePrimaria};
  }
`;

const ItemMenuLink = styled(NavLink)`
  ${estiloItemMenu}
`;

const ItemMenuExterno = styled.a`
  ${estiloItemMenu}
`;

/* ---------- Barra inferior (celular) ---------- */

const BarraInferior = styled.nav`
  position: fixed;
  left: 12px;
  right: 12px;
  bottom: 12px;
  z-index: 40;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: ${({ theme }) => theme.espacos.xs};
  padding: 6px 8px;
  background: ${({ theme }) => theme.cores.superficieMaisBaixa};
  border: 1px solid ${({ theme }) => theme.cores.contornoSuave};
  border-radius: ${({ theme }) => theme.raios.pilula};
  box-shadow: ${({ theme }) => theme.sombras.lg};

  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`;

const ItemBarra = styled(NavLink)`
  ${({ theme }) => theme.tipografia.labelSm}
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 6px 0;
  border-radius: ${({ theme }) => theme.raios.pilula};
  color: ${({ theme }) => theme.cores.sobreSuperficieVariante};
  transition: background ${({ theme }) => theme.movimento.estado};

  .material-symbols-outlined {
    font-size: 22px;
  }
  &.active {
    background: ${({ theme }) => theme.cores.primaria};
    color: ${({ theme }) => theme.cores.sobrePrimaria};
  }
`;

/* ---------- Rodapé ---------- */

const Rodape = styled.footer`
  width: 100%;
  max-width: ${({ theme }) => theme.larguraMaxima};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.espacos.md} ${({ theme }) => theme.espacos.md};
`;

const CartaoRodape = styled.div`
  ${({ theme }) => theme.tipografia.bodyMd}
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.lg};
  padding: ${({ theme }) => theme.espacos.lg};
  background: ${({ theme }) => theme.cores.primaria};
  color: ${({ theme }) => theme.cores.sobrePrimaria};
  border-radius: ${({ theme }) => theme.raios.xl};

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
    padding: ${({ theme }) => theme.espacos.xxl};
  }
`;

const ColunaRodape = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.espacos.sm};

  a:hover {
    text-decoration: underline;
  }
`;

const NomeRodape = styled.p`
  ${({ theme }) => theme.tipografia.headlineSm}
  font-family: ${({ theme }) => theme.fontes.titulo};
  font-weight: 900;
`;

const TituloColuna = styled.p`
  ${({ theme }) => theme.tipografia.labelMd}
  text-transform: uppercase;
  color: ${({ theme }) => theme.cores.primariaInversa};
`;

const LinkWhatsapp = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacos.sm};

  .material-symbols-outlined {
    font-size: 20px;
  }
`;

/* ---------- Componente ---------- */

export function Layout() {
  const [menuAberto, setMenuAberto] = useState(false);
  const { totalItens } = usePedido();
  const fecharMenu = () => setMenuAberto(false);

  return (
    <Pagina>
      <Cabecalho>
        <Pilula>
          <Marca to="/" onClick={fecharMenu}>
            <LogoCirculo>
              <Icone nome="pets" />
            </LogoCirculo>
            {loja.nome}
          </Marca>

          <NavTopo aria-label="Navegação principal">
            {linksTopo.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'}>
                {l.label}
              </NavLink>
            ))}
          </NavTopo>

          <Acoes>
            <BotaoLembretes
              to={acoesHeader.lembretes.to}
              aria-label={acoesHeader.lembretes.label}
              title={acoesHeader.lembretes.label}
            >
              <Icone nome={acoesHeader.lembretes.icone} />
            </BotaoLembretes>

            <BotaoLink
              to={acoesHeader.conta.to}
              aria-label={acoesHeader.conta.label}
              title="Meus agendamentos e conta"
            >
              <Icone nome={acoesHeader.conta.icone} />
            </BotaoLink>

            <BotaoLink
              to={acoesHeader.pedido.to}
              aria-label={`${acoesHeader.pedido.label} com ${totalItens} itens`}
              title={acoesHeader.pedido.label}
            >
              <Icone nome={acoesHeader.pedido.icone} />
              {totalItens > 0 && <Contador>{totalItens}</Contador>}
            </BotaoLink>

            <BotaoMenu
              type="button"
              aria-label="Abrir menu"
              aria-expanded={menuAberto}
              onClick={() => setMenuAberto((aberto) => !aberto)}
            >
              <Icone nome={menuAberto ? 'close' : 'menu'} />
            </BotaoMenu>
          </Acoes>
        </Pilula>

        {menuAberto && (
          <MenuRapido>
            {linksMenuRapido.map((item) =>
              item.tipo === 'whatsapp' ? (
                <ItemMenuExterno
                  key={item.label}
                  href={linkWhatsapp}
                  target="_blank"
                  rel="noreferrer"
                  onClick={fecharMenu}
                >
                  <Icone nome={item.icone} />
                  {item.label}
                </ItemMenuExterno>
              ) : (
                <ItemMenuLink key={item.to} to={item.to} onClick={fecharMenu}>
                  <Icone nome={item.icone} />
                  {item.label}
                </ItemMenuLink>
              )
            )}
          </MenuRapido>
        )}
      </Cabecalho>

      <Principal>
        <Outlet />
      </Principal>

      <Rodape>
        <CartaoRodape>
          <ColunaRodape>
            <NomeRodape>{loja.nome}</NomeRodape>
            <p>{loja.endereco}</p>
            <p>{loja.horarioFuncionamento}</p>
          </ColunaRodape>

          <ColunaRodape>
            <TituloColuna>Atalhos</TituloColuna>
            {linksRodape.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </ColunaRodape>

          <ColunaRodape>
            <TituloColuna>Fale com a gente</TituloColuna>
            <LinkWhatsapp href={linkWhatsapp} target="_blank" rel="noreferrer">
              <Icone nome="chat" />
              WhatsApp {loja.whatsappExibicao}
            </LinkWhatsapp>
          </ColunaRodape>
        </CartaoRodape>
      </Rodape>

      <BarraInferior aria-label="Menu inferior">
        {linksBarraInferior.map((l) => (
          <ItemBarra key={l.to} to={l.to} end={l.to === '/'} onClick={fecharMenu}>
            <Icone nome={l.icone} />
            {l.label}
          </ItemBarra>
        ))}
      </BarraInferior>
    </Pagina>
  );
}