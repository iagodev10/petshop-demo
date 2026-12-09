import { rotulosPorte } from '../../config/portes';
import { descreverProximoBanho } from '../../lib/proximoBanho';
import * as S from './PetCard.styles';

// "pet" é uma prop: o objeto do pet que a tela entrega a este card
export function PetCard({ pet }) {
  const proximo = descreverProximoBanho(pet);

  return (
    <S.Cartao>
      <S.Topo>
        {pet.foto ? (
          <S.Foto
            src={pet.foto}
            alt={pet.nome}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          <S.FotoVazia>
            <span className="material-symbols-outlined" aria-hidden="true">
              pets
            </span>
          </S.FotoVazia>
        )}
        <S.Info>
          <S.NomeLinha>
            <S.Nome>{pet.nome}</S.Nome>
            <S.Selo $destaque={pet.porte === 'grande'}>{rotulosPorte[pet.porte]}</S.Selo>
          </S.NomeLinha>
          <S.Detalhe>
            {pet.raca} • {pet.idade} {pet.idade === 1 ? 'ano' : 'anos'}
          </S.Detalhe>
        </S.Info>
      </S.Topo>

      <S.ProximoBanho>
        <S.Rotulo>
          <span className="material-symbols-outlined" aria-hidden="true">
            event
          </span>
          Próximo banho
        </S.Rotulo>
        <S.Valor $tom={proximo.tom}>{proximo.texto}</S.Valor>
      </S.ProximoBanho>

      <S.Acoes>
        {/* ?pet=ID avisa a agenda qual pet já vem selecionado */}
        <S.BotaoPrincipal to={`/agenda?pet=${pet.id}`}>Agendar banho</S.BotaoPrincipal>
        <S.BotaoSecundario to={`/pets/${pet.id}/editar`}>Editar</S.BotaoSecundario>
      </S.Acoes>
    </S.Cartao>
  );
}