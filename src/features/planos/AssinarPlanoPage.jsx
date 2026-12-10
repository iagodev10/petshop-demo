import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CabecalhoFoco } from '../../components/layout/CabecalhoFoco';
import { Conteudo } from '../../components/layout/LayoutFoco.styles';
import { ImagemSegura } from '../../components/ui/ImagemSegura';
import { buscarPlanoPorId, obterValoresPlano, planos } from '../../config/planos';
import { rotulosPorte } from '../../config/portes';
import { formatarMoeda } from '../../lib/formatarMoeda';
import { usePets } from '../pets/usePets';
import { useAssinaturasAtivas } from './useAssinaturasAtivas';
import { useAssinarPlano } from './useAssinarPlano';
import * as S from './AssinarPlanoPage.styles';

const formasPagamento = [
  { id: 'pix', label: 'Pix mensal', icone: 'qr_code_2' },
  { id: 'cartao', label: 'Cartão de crédito', icone: 'credit_card' },
];

export function AssinarPlanoPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const plano = buscarPlanoPorId(searchParams.get('plano')) ?? planos[1];
  const petParam = searchParams.get('pet');

  const { data: pets, isLoading: carregandoPets } = usePets();
  const { data: assinaturas } = useAssinaturasAtivas();
  const assinar = useAssinarPlano();

  const [petIdEscolhido, setPetIdEscolhido] = useState(petParam);
  const [formaPagamento, setFormaPagamento] = useState('pix');

  const petId = pets?.some((p) => p.id === petIdEscolhido)
    ? petIdEscolhido
    : (pets?.[0]?.id ?? null);

  const petSelecionado = pets?.find((p) => p.id === petId) ?? null;
  const valores = obterValoresPlano(plano, petSelecionado?.porte ?? 'medio');

  const assinaturaAtualDoPet = petId
    ? assinaturas?.find((a) => a.petId === petId && a.status === 'ativa')
    : null;

  function confirmar() {
    if (!petId) return;
    assinar.mutate(
      { petId, planoId: plano.id, formaPagamento },
      {
        onSuccess: (nova) => {
          navigate(`/assinatura/${nova.id}`, { replace: true });
        },
      }
    );
  }

  return (
    <>
      <CabecalhoFoco titulo="Assinar plano" voltarPara="/planos" fecharPara="/" />

      <Conteudo>
        <S.Coluna>
          <S.Titulo>Finalize sua assinatura</S.Titulo>

          <S.CartaoSecao>
            <S.TituloSecao>1. Para qual pet?</S.TituloSecao>

            {carregandoPets && <S.Aviso>Carregando seus pets...</S.Aviso>}

            {!carregandoPets && (!pets || pets.length === 0) && (
              <>
                <S.Aviso>Você precisa cadastrar um pet antes de assinar um plano.</S.Aviso>
                <S.LinkCadastrarPet to="/pets/novo">Cadastrar pet</S.LinkCadastrarPet>
              </>
            )}

            {pets && pets.length > 0 && (
              <>
                <S.GradePets>
                  {pets.map((pet) => {
                    const selecionado = pet.id === petId;
                    return (
                      <S.BotaoPet
                        key={pet.id}
                        type="button"
                        aria-pressed={selecionado}
                        $selecionado={selecionado}
                        onClick={() => setPetIdEscolhido(pet.id)}
                      >
                        <ImagemSegura
                          src={pet.foto}
                          alt={pet.nome}
                          ComponenteImagem={S.FotoPet}
                          fallback={
                            <S.FotoPetVazia>
                              <span className="material-symbols-outlined" aria-hidden="true">
                                pets
                              </span>
                            </S.FotoPetVazia>
                          }
                        />
                        <div>
                          <S.NomePet>{pet.nome}</S.NomePet>
                          <S.PortePet>{rotulosPorte[pet.porte]}</S.PortePet>
                        </div>
                      </S.BotaoPet>
                    );
                  })}
                </S.GradePets>

                {assinaturaAtualDoPet && (
                  <S.NotaSubstituicao>
                    Este pet já possui o {assinaturaAtualDoPet.plano}. Ao confirmar, o plano novo
                    substitui o anterior.
                  </S.NotaSubstituicao>
                )}
              </>
            )}
          </S.CartaoSecao>

          <S.CartaoSecao>
            <S.TopoSecao>
              <S.TituloSecao>2. Plano selecionado</S.TituloSecao>
              <S.SeloEconomia>
                Economize {formatarMoeda(valores.economia, { centavos: false })}/mês
              </S.SeloEconomia>
            </S.TopoSecao>

            <S.ResumoPlano>
              <div>
                <S.PlanoNome>{plano.nomeCurto}</S.PlanoNome>
                <S.PlanoSub>
                  {petSelecionado
                    ? `${rotulosPorte[petSelecionado.porte]} • ${plano.resumoCurto}`
                    : plano.resumoCurto}
                </S.PlanoSub>
              </div>
              <S.PlanoValor>{formatarMoeda(valores.preco)}</S.PlanoValor>
            </S.ResumoPlano>
          </S.CartaoSecao>

          <S.CartaoSecao>
            <S.TituloSecao>3. Forma de pagamento</S.TituloSecao>
            <S.GradePagamento>
              {formasPagamento.map((forma) => {
                const selecionado = formaPagamento === forma.id;
                return (
                  <S.BotaoPagamento
                    key={forma.id}
                    type="button"
                    aria-pressed={selecionado}
                    $selecionado={selecionado}
                    onClick={() => setFormaPagamento(forma.id)}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {forma.icone}
                    </span>
                    <span>{forma.label}</span>
                  </S.BotaoPagamento>
                );
              })}
            </S.GradePagamento>
          </S.CartaoSecao>

          {assinar.isError && (
            <S.Erro role="alert">Não foi possível concluir a assinatura. Tente novamente.</S.Erro>
          )}

          <S.BotaoConfirmar
            type="button"
            disabled={!petId || assinar.isPending}
            onClick={confirmar}
          >
            {assinar.isPending
              ? 'Confirmando assinatura...'
              : `Confirmar assinatura • ${formatarMoeda(valores.preco)}/mês`}
          </S.BotaoConfirmar>
        </S.Coluna>
      </Conteudo>
    </>
  );
}
