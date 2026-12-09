import { tutorDemo } from '../../config/demo';
import { usePets } from './usePets';
import { useTutor } from './useTutor';
import { PetCard } from './PetCard';
import { PetsVazio } from './PetsVazio';
import * as S from './MeusPetsPage.styles';

export function MeusPetsPage() {
  // "data: pets" só renomeia o campo "data" para "pets"
  const { data: pets, isLoading, isError } = usePets();
  const { data: tutor } = useTutor();
  const nomeTutor = tutor?.nome ?? tutorDemo.nome;

  return (
    <S.Pagina>
      <S.Cabecalho>
        <div>
          <S.Tutor>Tutor(a): {nomeTutor}</S.Tutor>
          <S.Titulo>Meus pets</S.Titulo>
        </div>

        <S.BotaoAdicionar to="/pets/novo">
          <span className="material-symbols-outlined" aria-hidden="true">
            add
          </span>
          Adicionar pet
        </S.BotaoAdicionar>
      </S.Cabecalho>

      {isLoading && <S.Aviso>Carregando seus pets...</S.Aviso>}
      {isError && <S.Aviso>Não foi possível carregar seus pets. Tente novamente.</S.Aviso>}

      {pets && pets.length === 0 && <PetsVazio />}

      {pets && pets.length > 0 && (
        <S.Lista>
          {pets.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </S.Lista>
      )}
    </S.Pagina>
  );
}