import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CabecalhoFoco } from '../../components/layout/CabecalhoFoco';
import { Conteudo } from '../../components/layout/LayoutFoco.styles';
import { ImagemSegura } from '../../components/ui/ImagemSegura';
import { buscarPlanoPorId } from '../../config/planos';
import { rotulosPorte } from '../../config/portes';
import { formatarDataCurta } from '../../lib/formatarData';
import { formatarMoeda } from '../../lib/formatarMoeda';
import { usePet } from '../pets/usePet';
import { usePets } from '../pets/usePets';
import { useAssinaturaPorId } from './useAssinaturaPorId';
import { useAssinaturasAtivas } from './useAssinaturasAtivas';
import { useCancelarAssinatura } from './useCancelarAssinatura';
import * as S from './AssinaturaAtivaPage.styles';

export function AssinaturaAtivaPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [gerenciando, setGerenciando] = useState(false);

  const { data: ativas, isLoading: carregandoAtivas } = useAssinaturasAtivas();
  const { data: porId, isLoading: carregandoPorId } = useAssinaturaPorId(id);
  const { data: pets } = usePets();
  const cancelar = useCancelarAssinatura();

  const assinatura = id ? porId : (ativas?.[0] ?? null);
  const { data: pet, isLoading: carregandoPet } = usePet(assinatura?.petId);

  const carregando = (id ? carregandoPorId : carregandoAtivas) || (assinatura && carregandoPet);

  if (carregando) {
    return (
      <>
        <CabecalhoFoco titulo="Meu plano mensal" voltarPara="/planos" fecharPara="/" />
        <Conteudo>
          <S.Aviso>Carregando assinatura...</S.Aviso>
        </Conteudo>
      </>
    );
  }

  if (!assinatura || assinatura.status !== 'ativa') {
    return (
      <>
        <CabecalhoFoco titulo="Meu plano mensal" voltarPara="/planos" fecharPara="/" />
        <Conteudo>
          <S.Vazio>
            <S.Titulo>Nenhuma assinatura ativa</S.Titulo>
            <S.Aviso>Assine um plano mensal para economizar nos banhos do seu pet.</S.Aviso>
            <S.BotaoPrincipal to="/planos">Conhecer planos</S.BotaoPrincipal>
          </S.Vazio>
        </Conteudo>
      </>
    );
  }

  const planoConfig = buscarPlanoPorId(assinatura.planoId);
  const totalBanhos = assinatura.banhosPorMes ?? planoConfig?.banhosPorMes ?? 4;
  const restantes = Math.min(totalBanhos, assinatura.banhosRestantes ?? 0);
  const usados = Math.max(0, totalBanhos - restantes);
  const percentual = totalBanhos > 0 ? Math.round((usados / totalBanhos) * 100) : 0;
  const totalHidratacoes = assinatura.hidratacoesPorMes ?? planoConfig?.hidratacoesPorMes ?? 0;
  const hidratacoesRestantes = Math.min(
    totalHidratacoes,
    assinatura.hidratacoesRestantes ?? totalHidratacoes
  );
  const valorMensal = assinatura.valorMensal ?? planoConfig?.preco ?? 260;
  const bonus =
    totalHidratacoes > 0
      ? `${hidratacoesRestantes} de ${totalHidratacoes} ${
          totalHidratacoes === 1 ? 'hidratação bônus restante' : 'hidratações bônus restantes'
        }`
      : (planoConfig?.bonus ?? 'Benefícios do clube ativos');

  function cancelarPlano() {
    cancelar.mutate(assinatura.id, {
      onSuccess: () => {
        setGerenciando(false);
        navigate('/planos', { replace: true });
      },
    });
  }

  return (
    <>
      <CabecalhoFoco titulo="Meu plano mensal" voltarPara="/planos" fecharPara="/" />

      <Conteudo>
        <S.Coluna>
          <S.Cabecalho>
            <S.SeloAtiva>Assinatura ativa</S.SeloAtiva>
            <S.Titulo>{assinatura.plano}</S.Titulo>
          </S.Cabecalho>

          {ativas && ativas.length > 1 && (
            <S.ListaPilulas>
              {ativas.map((item) => {
                const petItem = pets?.find((p) => p.id === item.petId);
                return (
                  <S.PilulaPet
                    key={item.id}
                    to={`/assinatura/${item.id}`}
                    $ativa={item.id === assinatura.id}
                  >
                    {petItem?.nome ?? 'Pet'} • {item.plano}
                  </S.PilulaPet>
                );
              })}
            </S.ListaPilulas>
          )}

          <S.Cartao>
            <S.TopoPet>
              <S.PetEsquerda>
                <ImagemSegura
                  src={pet?.foto}
                  alt={pet?.nome ?? 'Pet'}
                  ComponenteImagem={S.Foto}
                  fallback={
                    <S.FotoVazia>
                      <span className="material-symbols-outlined" aria-hidden="true">
                        pets
                      </span>
                    </S.FotoVazia>
                  }
                />

                <div>
                  <S.NomePet>{pet?.nome ?? 'Pet'}</S.NomePet>
                  <S.RacaPet>
                    {pet ? `${pet.raca} • ${rotulosPorte[pet.porte]}` : 'Carregando pet'}
                  </S.RacaPet>
                </div>
              </S.PetEsquerda>

              <S.PrecoMensal>{formatarMoeda(valorMensal, { centavos: false })}/mês</S.PrecoMensal>
            </S.TopoPet>

            <S.BlocoProgresso>
              <S.LinhaProgresso>
                <S.RotuloUso>Banhos usados no ciclo</S.RotuloUso>
                <S.ContagemUso>
                  {usados} de {totalBanhos} usados ({restantes}{' '}
                  {restantes === 1 ? 'restante' : 'restantes'})
                </S.ContagemUso>
              </S.LinhaProgresso>

              <S.Trilha
                role="progressbar"
                aria-label="Banhos usados no ciclo"
                aria-valuemin={0}
                aria-valuemax={totalBanhos}
                aria-valuenow={usados}
              >
                <S.Preenchimento $percentual={percentual} />
              </S.Trilha>

              <S.RodapeProgresso>
                <span>{bonus}</span>
                {assinatura.proximaRenovacao && (
                  <span>
                    Próxima renovação: {formatarDataCurta(new Date(assinatura.proximaRenovacao))}
                  </span>
                )}
              </S.RodapeProgresso>
            </S.BlocoProgresso>

            <S.Acoes>
              <S.BotaoPrincipal to={pet ? `/agenda?pet=${pet.id}` : '/agenda'}>
                Agendar com meu plano
              </S.BotaoPrincipal>
              <S.BotaoSecundario
                type="button"
                aria-expanded={gerenciando}
                onClick={() => setGerenciando((aberto) => !aberto)}
              >
                Gerenciar plano
              </S.BotaoSecundario>
            </S.Acoes>

            {gerenciando && (
              <S.PainelGerenciar>
                <S.LinkTrocar to="/planos">Trocar de plano</S.LinkTrocar>
                <S.BotaoCancelar
                  type="button"
                  disabled={cancelar.isPending}
                  onClick={cancelarPlano}
                >
                  {cancelar.isPending ? 'Cancelando...' : 'Cancelar assinatura'}
                </S.BotaoCancelar>
              </S.PainelGerenciar>
            )}
          </S.Cartao>
        </S.Coluna>
      </Conteudo>
    </>
  );
}
