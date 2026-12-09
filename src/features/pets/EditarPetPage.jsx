import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CabecalhoFoco } from '../../components/layout/CabecalhoFoco';
import { Conteudo } from '../../components/layout/LayoutFoco.styles';
import { tutorDemo } from '../../config/demo';
import { FormularioPet } from './FormularioPet';
import { useAtualizarPet } from './useAtualizarPet';
import { useExcluirPet } from './useExcluirPet';
import { usePet } from './usePet';
import { useTutor } from './useTutor';
import * as S from './EditarPetPage.styles';

export function EditarPetPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: pet, isLoading, isError } = usePet(id);
  const { data: tutor } = useTutor();
  const atualizarPet = useAtualizarPet();
  const excluirPet = useExcluirPet();
  const [confirmarExclusao, setConfirmarExclusao] = useState(false);

  useEffect(() => {
    if (!confirmarExclusao) return;
    function aoPressionar(evento) {
      if (evento.key === 'Escape' && !excluirPet.isPending) {
        setConfirmarExclusao(false);
      }
    }
    window.addEventListener('keydown', aoPressionar);
    return () => window.removeEventListener('keydown', aoPressionar);
  }, [confirmarExclusao, excluirPet.isPending]);

  function salvar(dados) {
    atualizarPet.mutate(
      { id, dados: { ...dados, idade: Number(dados.idade) } },
      {
        onSuccess: () => navigate('/pets', { replace: true }),
      }
    );
  }

  function confirmarRemover() {
    excluirPet.mutate(id, {
      onSuccess: () => {
        setConfirmarExclusao(false);
        navigate('/pets', { replace: true });
      },
    });
  }

  return (
    <>
      <CabecalhoFoco titulo="Editar pet" voltarPara="/pets" fecharPara="/pets" />

      <Conteudo>
        {isLoading && <S.Aviso>Carregando dados do pet...</S.Aviso>}

        {(isError || (!isLoading && !pet)) && (
          <S.Cartao>
            <S.Titulo>Pet não encontrado</S.Titulo>
            <S.Subtitulo>Esse cadastro pode ter sido removido.</S.Subtitulo>
          </S.Cartao>
        )}

        {pet && (
          <S.Coluna>
            <S.Cartao>
              <div>
                <S.Titulo>Editar {pet.nome}</S.Titulo>
                <S.Subtitulo>
                  Alterar o porte ajusta automaticamente os valores dos próximos agendamentos.
                </S.Subtitulo>
              </div>

              <FormularioPet
                valoresIniciais={{
                  nome: pet.nome ?? '',
                  especie: pet.especie ?? '',
                  raca: pet.raca ?? '',
                  porte: pet.porte ?? '',
                  idade: String(pet.idade ?? ''),
                  observacoes: pet.observacoes ?? '',
                  foto: pet.foto ?? '',
                  tutorNome: tutor?.nome ?? tutorDemo.nome,
                  tutorTelefone: tutor?.telefone ?? tutorDemo.telefone,
                }}
                onSalvar={salvar}
                salvando={atualizarPet.isPending}
                erroEnvio={atualizarPet.isError ? 'Não foi possível atualizar. Tente novamente.' : ''}
                textoBotao="Salvar alterações"
              />
            </S.Cartao>

            <S.ZonaExclusao>
              <div>
                <S.TituloExclusao>Remover cadastro de {pet.nome}</S.TituloExclusao>
                <S.TextoExclusao>
                  Agendamentos futuros e plano ativo desse pet também serão cancelados.
                </S.TextoExclusao>
              </div>
              <S.BotaoExcluir
                type="button"
                onClick={() => {
                  excluirPet.reset();
                  setConfirmarExclusao(true);
                }}
              >
                Excluir pet
              </S.BotaoExcluir>
            </S.ZonaExclusao>
          </S.Coluna>
        )}
      </Conteudo>

      {confirmarExclusao && pet && (
        <S.ModalFundo
          role="dialog"
          aria-modal="true"
          aria-labelledby="titulo-excluir-pet"
          onClick={() => {
            if (!excluirPet.isPending) setConfirmarExclusao(false);
          }}
        >
          <S.ModalCartao onClick={(e) => e.stopPropagation()}>
            <S.ModalTitulo id="titulo-excluir-pet">Excluir {pet.nome}?</S.ModalTitulo>
            <S.ModalTexto>
              O perfil de {pet.nome} será removido da sua lista e eventuais agendamentos futuros ou
              assinatura ativa serão cancelados.
            </S.ModalTexto>

            {excluirPet.isError && (
              <S.ModalErro role="alert">
                Não foi possível excluir o pet. Tente novamente.
              </S.ModalErro>
            )}

            <S.ModalAcoes>
              <S.BotaoManter
                type="button"
                disabled={excluirPet.isPending}
                onClick={() => setConfirmarExclusao(false)}
              >
                Voltar
              </S.BotaoManter>
              <S.BotaoConfirmarExclusao
                type="button"
                disabled={excluirPet.isPending}
                onClick={confirmarRemover}
              >
                {excluirPet.isPending ? 'Excluindo...' : 'Sim, excluir'}
              </S.BotaoConfirmarExclusao>
            </S.ModalAcoes>
          </S.ModalCartao>
        </S.ModalFundo>
      )}
    </>
  );
}
