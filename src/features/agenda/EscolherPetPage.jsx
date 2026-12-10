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
  const { rascunho, atualizar, limpar } = useAgendamento();

  // Vindo de "Agendar banho" num card de pet, o endereço traz ?pet=ID
  const [searchParams, setSearchParams] = useSearchParams();
  const petDoLink = searchParams.get('pet');

  useEffect(() => {
    if (!petDoLink || !pets) return;
    if (pets.some((p) => p.id === petDoLink)) {
      atualizar({ petId: petDoLink, remarcarDeId: null });
    }
    // Tira o ?pet= do endereço para não repetir a seleção depois
    setSearchParams({}, { replace: true });
  }, [petDoLink, pets, atualizar, setSearchParams]);

  // Só vale como escolhido se o pet ainda existir na lista
  const petSelecionado = pets?.find((p) => p.id === rascunho.petId) ?? null;
  const petId = petSelecionado?.id ?? null;

  return (
    <>
      <CabecalhoFoco titulo="Agendar • Passo 1 de 4" voltarPara="/" fecharPara="/" />

      <Conteudo>
        <S.Coluna>
          <ProgressoPassos atual={1} />

          {rascunho.remarcarDeId && (
            <S.BannerRemarcar>
              <span>Você está remarcando um agendamento existente.</span>
              <S.BotaoBanner type="button" onClick={limpar}>
                Fazer novo agendamento
              </S.BotaoBanner>
            </S.BannerRemarcar>
          )}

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
            <S.BarraInterna>
              <S.ResumoBarra>
                <S.RotuloBarra>Passo 1 de 4</S.RotuloBarra>
                <S.ValorBarra>
                  {petSelecionado
                    ? `Pet escolhido: ${petSelecionado.nome}`
                    : 'Selecione um pet acima'}
                </S.ValorBarra>
              </S.ResumoBarra>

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
            </S.BarraInterna>
          </S.Rodape>
        </S.Coluna>
      </Conteudo>
    </>
  );
}