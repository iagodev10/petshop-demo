import { useParams } from 'react-router-dom';
import { ImagemSegura } from '../../components/ui/ImagemSegura';
import { tutorDemo } from '../../config/demo';
import { rotulosPorte } from '../../config/portes';
import { usePet } from './usePet';
import { useTutor } from './useTutor';
import * as S from './PetCadastradoPage.styles';

export function PetCadastradoPage() {
  // useParams lê o ":id" que está no endereço (/pets/pet-123/cadastrado)
  const { id } = useParams();
  const { data: pet, isLoading, isError } = usePet(id);
  const { data: tutor } = useTutor();
  const nomeTutor = tutor?.nome ?? tutorDemo.nome;

  if (isLoading) {
    return (
      <S.Tela>
        <S.Aviso>Carregando...</S.Aviso>
      </S.Tela>
    );
  }

  if (isError || !pet) {
    return (
      <S.Tela>
        <S.Cartao>
          <S.Titulo>Pet não encontrado</S.Titulo>
          <S.BotaoSecundario to="/pets">Ver meus pets</S.BotaoSecundario>
        </S.Cartao>
      </S.Tela>
    );
  }

  return (
    <S.Tela>
      <S.Cartao>
        <S.Selo>
          <span className="material-symbols-outlined" aria-hidden="true">
            check_circle
          </span>
        </S.Selo>

        <S.Textos>
          <S.Titulo>Pet cadastrado com sucesso!</S.Titulo>
          <S.Descricao>
            O perfil do {pet.nome} já está pronto para agendamentos e planos mensais.
          </S.Descricao>
        </S.Textos>

        <S.Resumo>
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
            <S.Nome>{pet.nome}</S.Nome>
            <S.Detalhe>
              {pet.raca} • {rotulosPorte[pet.porte]}
            </S.Detalhe>
            <S.Tutor>Tutor(a): {nomeTutor}</S.Tutor>
          </S.Info>
        </S.Resumo>

        <S.Acoes>
          <S.BotaoPrincipal to={`/agenda?pet=${pet.id}`}>Agendar agora</S.BotaoPrincipal>
          <S.BotaoSecundario to="/pets">Ver meus pets</S.BotaoSecundario>
        </S.Acoes>
      </S.Cartao>
    </S.Tela>
  );
}