import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CabecalhoFoco } from '../../components/layout/CabecalhoFoco';
import { Conteudo } from '../../components/layout/LayoutFoco.styles';
import { ProgressoPassos } from '../../components/ui/ProgressoPassos';
import { usePets } from '../pets/usePets';
import { useAgendamento } from './AgendamentoContext';
import { PetOpcao } from './PetOpcao';
import * as S from './EscolherPetPage.styles';

export function EscolherPetPage() {
  const navigate = useNavigate();
  const { data: pets, isLoading, isError } = usePets();
  const { rascunho, atualizar } = useAgendamento();

  // Vindo de "Agendar banho" num card de pet, o endereço traz ?pet=ID
  const [searchParams, setSearchParams] = useSearchParams();
  const petDoLink = searchParams.get('pet');

  useEffect(() => {
    if (!petDoLink || !pets) return;
    if (pets.some((p) => p.id === petDoLink)) atualizar({ petId: petDoLink });
    // Tira o ?pet= do endereço para não repetir a seleção depois
    setSearchParams({}, { replace: true });
  }, [petDoLink, pets, atualizar, setSearchParams]);

  // Só vale como escolhido se o pet ainda existir na lista
  const petId = pets?.some((p) => p.id === rascunho.petId) ? rascunho.petId : null;

  return (
    <>
      <CabecalhoFoco titulo="Agendar • Passo 1 de 4" voltarPara="/" fecharPara="/" />

      <Conteudo>
        <S.Coluna>
          <ProgressoPassos atual={1} />

          <div>
            <S.Titulo>Qual pet vai tomar banho?</S.Titulo>
            <S.Subtitulo>
              Os valores dos serviços são ajustados automaticamente pelo porte.
            </S.Subtitulo>
          </div>

          {isLoading && <S.Aviso>Carregando seus pets...</S.Aviso>}
          {isError && <S.Aviso>Não foi possível carregar seus pets. Tente novamente.</S.Aviso>}

          {pets && (
            <S.Lista>
              {pets.map((pet) => (
                <PetOpcao
                  key={pet.id}
                  pet={pet}
                  selecionado={pet.id === petId}
                  onEscolher={(id) => atualizar({ petId: id })}
                />
              ))}

              <S.CartaoNovo to="/pets/novo">
                <span className="material-symbols-outlined" aria-hidden="true">
                  add_circle
                </span>
                Cadastrar novo pet
              </S.CartaoNovo>
            </S.Lista>
          )}

          <S.Rodape>
            <S.BotaoContinuar
              type="button"
              disabled={!petId}
              onClick={() => navigate('/agenda/servicos')}
            >
              Continuar para serviços
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_forward
              </span>
            </S.BotaoContinuar>
          </S.Rodape>
        </S.Coluna>
      </Conteudo>
    </>
  );
}