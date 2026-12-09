import { Outlet } from 'react-router-dom';
import { loja } from '../../config/loja';
import * as S from './LayoutAdmin.styles';

export function LayoutAdmin() {
  return (
    <S.Pagina>
      <S.Cabecalho>
        <S.Barra>
          <S.Marca to="/admin">
            <S.IconeMarca>
              <span className="material-symbols-outlined" aria-hidden="true">
                storefront
              </span>
            </S.IconeMarca>
            <S.NomeMarca>
              {loja.nome}
              <S.SufixoMarca> Admin</S.SufixoMarca>
            </S.NomeMarca>
          </S.Marca>

          <S.Navegacao aria-label="Navegação admin">
            <S.ItemNav to="/admin" end>
              Painel
            </S.ItemNav>
            <S.ItemNav to="/admin/agenda">
              <S.TextoAgendaCurto>Agenda</S.TextoAgendaCurto>
              <S.TextoAgendaLongo>Agenda do dia</S.TextoAgendaLongo>
            </S.ItemNav>
            <S.BotaoVerApp to="/">Ver app</S.BotaoVerApp>
          </S.Navegacao>
        </S.Barra>
      </S.Cabecalho>

      <Outlet />
    </S.Pagina>
  );
}
