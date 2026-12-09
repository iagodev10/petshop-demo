import { Hero } from './Hero';
import { Destaques } from './Destaques';
import { Servicos } from './Servicos';
import { PlanosResumo } from './PlanosResumo';
import { GaleriaResumo } from './GaleriaResumo';
import { ProdutosResumo } from './ProdutosResumo';
import * as S from './HomePage.styles';

export function HomePage() {
  return (
    <S.Pagina>
      <Hero />
      <Destaques />
      <Servicos />
      <PlanosResumo />
      <S.Duplo>
        <GaleriaResumo />
        <ProdutosResumo />
      </S.Duplo>
    </S.Pagina>
  );
}