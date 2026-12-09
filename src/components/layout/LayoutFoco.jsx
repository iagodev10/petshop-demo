import { Outlet } from 'react-router-dom';
import * as S from './LayoutFoco.styles';

export function LayoutFoco() {
  return (
    <S.Pagina>
      <Outlet />
    </S.Pagina>
  );
}