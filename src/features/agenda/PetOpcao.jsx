import { ImagemSegura } from '../../components/ui/ImagemSegura';
import { rotulosPorte } from '../../config/portes';
import * as S from './PetOpcao.styles';

export function PetOpcao({ pet, selecionado, onEscolher }) {
  return (
    <S.Cartao
      type="button"
      aria-pressed={selecionado}
      $ativo={selecionado}
      onClick={() => onEscolher(pet.id)}
    >
      <ImagemSegura
        src={pet.foto}
        alt={pet.nome}
        ComponenteImagem={S.Foto}
        fallback={
          <S.FotoVazia>
            <span className="material-symbols-outlined" aria-hidden="true">
              pets
            </span>
          </S.FotoVazia>
        }
      />

      <S.Info>
        <S.Linha>
          <S.Nome>{pet.nome}</S.Nome>
          <S.Marca $ativo={selecionado}>
            <span className="material-symbols-outlined" aria-hidden="true">
              {selecionado ? 'check_circle' : 'radio_button_unchecked'}
            </span>
          </S.Marca>
        </S.Linha>
        <S.Raca>{pet.raca}</S.Raca>
        <S.Selo $destaque={pet.porte === 'grande'}>{rotulosPorte[pet.porte]}</S.Selo>
      </S.Info>
    </S.Cartao>
  );
}