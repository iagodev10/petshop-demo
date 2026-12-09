import { BotaoAdicionar } from './MeusPetsPage.styles';
import * as S from './PetsVazio.styles';

export function PetsVazio() {
  return (
    <S.Caixa>
      <S.Circulo>
        <span className="material-symbols-outlined" aria-hidden="true">
          pets
        </span>
      </S.Circulo>

      <S.Textos>
        <S.Titulo>Nenhum pet cadastrado ainda</S.Titulo>
        <S.Descricao>
          Cadastre seu cão ou gato para ver preços automáticos por porte e acompanhar
          lembretes de banho.
        </S.Descricao>
      </S.Textos>

      <BotaoAdicionar to="/pets/novo">
        <span className="material-symbols-outlined" aria-hidden="true">
          add
        </span>
        Cadastrar primeiro pet
      </BotaoAdicionar>
    </S.Caixa>
  );
}