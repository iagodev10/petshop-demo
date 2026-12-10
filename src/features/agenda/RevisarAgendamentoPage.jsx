import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { parse } from 'date-fns';
import { CabecalhoFoco } from '../../components/layout/CabecalhoFoco';
import { Conteudo } from '../../components/layout/LayoutFoco.styles';
import { ImagemSegura } from '../../components/ui/ImagemSegura';
import { ProgressoPassos } from '../../components/ui/ProgressoPassos';
import { agenda } from '../../config/agenda';
import { buscarPlanoPorId } from '../../config/planos';
import { rotulosPorte, siglasPorte } from '../../config/portes';
import { servicos } from '../../config/servicos';
import { calcularPreco, calcularTotal } from '../../lib/calcularPreco';
import { formatarDataHora, formatarDataHoraCurta } from '../../lib/formatarData';
import { formatarMoeda } from '../../lib/formatarMoeda';
import { criarLinkWhatsapp, criarMensagemAgendamento } from '../../lib/whatsapp';
import { usePet } from '../pets/usePet';
import { useTutor } from '../pets/useTutor';
import { useAgendamento } from './AgendamentoContext';
import { useAgendamentoPorId } from './useAgendamentoPorId';
import { useAssinatura } from './useAssinatura';
import { useCriarAgendamento } from './useCriarAgendamento';
import { useHorariosOcupados } from './useHorariosOcupados';
import { useRemarcarAgendamento } from './useRemarcarAgendamento';
import * as S from './RevisarAgendamentoPage.styles';

export function RevisarAgendamentoPage() {
  const navigate = useNavigate();
  const { rascunho, limpar } = useAgendamento();
  const { data: pet, isError } = usePet(rascunho.petId);
  const { data: tutor } = useTutor();
  const { data: assinatura } = useAssinatura(rascunho.petId);
  const { data: ocupados } = useHorariosOcupados(rascunho.remarcarDeId);
  const {
    data: agendamentoOriginal,
    isLoading: carregandoOriginal,
    isError: erroOriginal,
  } = useAgendamentoPorId(rascunho.remarcarDeId);
  const criar = useCriarAgendamento();
  const remarcar = useRemarcarAgendamento();
  const [usarPlano, setUsarPlano] = useState(true);
  const [concluido, setConcluido] = useState(false);

  const remarcando = !!rascunho.remarcarDeId;
  const mutacao = remarcando ? remarcar : criar;

  // Após confirmar, evita que limpar() acione os redirecionamentos abaixo antes de sair da página
  if (concluido || mutacao.isSuccess) return null;

  // Falta alguma escolha dos passos anteriores: volta ao passo que falta
  if (!rascunho.petId || isError) return <Navigate to="/agenda" replace />;
  if (rascunho.servicos.length === 0) return <Navigate to="/agenda/servicos" replace />;
  if (!rascunho.data || !rascunho.hora) return <Navigate to="/agenda/horario" replace />;
  if (remarcando && erroOriginal) return <Navigate to="/agendamentos" replace />;

  // Junta "2026-12-08" e "11:30" em uma data só
  const inicio = parse(`${rascunho.data} ${rascunho.hora}`, 'yyyy-MM-dd HH:mm', new Date());

  const linhas = rascunho.servicos
    .map((id) => servicos.find((s) => s.id === id))
    .filter(Boolean);

  const total = pet ? calcularTotal(rascunho.servicos, pet.porte) : 0;

  const planoConfig = assinatura ? buscarPlanoPorId(assinatura.planoId) : null;
  const creditoBanhoOriginal = remarcando && agendamentoOriginal?.usouPlano ? 1 : 0;
  const creditoHidratacaoOriginal =
    remarcando && agendamentoOriginal?.usouHidratacaoPlano ? 1 : 0;

  const banhosDisponiveis = (assinatura?.banhosRestantes ?? 0) + creditoBanhoOriginal;
  const hidratacoesDisponiveis =
    (assinatura?.hidratacoesRestantes ?? planoConfig?.hidratacoesPorMes ?? 0) +
    creditoHidratacaoOriginal;

  const cobreBanho = !!assinatura && banhosDisponiveis > 0 && rascunho.servicos.includes('banho');
  const cobreHidratacao =
    !!assinatura && hidratacoesDisponiveis > 0 && rascunho.servicos.includes('hidratacao');
  const descontoTaxiRatio =
    assinatura &&
    (planoConfig?.descontoTaxiDog ?? 0) > 0 &&
    rascunho.servicos.includes('taxi_dog')
      ? planoConfig.descontoTaxiDog
      : 0;

  const planoDisponivel = cobreBanho || cobreHidratacao || descontoTaxiRatio > 0;

  const abatimentoBanho = pet && cobreBanho ? calcularPreco('banho', pet.porte) : 0;
  const abatimentoHidratacao =
    pet && cobreHidratacao ? calcularPreco('hidratacao', pet.porte) : 0;
  const abatimentoTaxi =
    pet && descontoTaxiRatio > 0
      ? Math.round(calcularPreco('taxi_dog', pet.porte) * descontoTaxiRatio * 100) / 100
      : 0;

  const abatimentoTotal = abatimentoBanho + abatimentoHidratacao + abatimentoTaxi;
  const aplicarPlano = planoDisponivel && usarPlano;
  const valorAPagar = Math.max(0, total - (aplicarPlano ? abatimentoTotal : 0));

  const beneficiosAplicados = [
    cobreBanho ? '1 banho' : null,
    cobreHidratacao ? '1 hidratação bônus' : null,
    descontoTaxiRatio > 0 ? '50% no Táxi Dog' : null,
  ]
    .filter(Boolean)
    .join(' + ');

  const inicioMs = inicio.getTime();
  const ocupadosNoHorario = (ocupados ?? []).filter(
    (iso) => new Date(iso).getTime() === inicioMs
  ).length;
  const horarioIndisponivel = ocupadosNoHorario >= agenda.vagasPorHorario;

  const dadosAgendamento = {
    petId: pet?.id,
    servicos: rascunho.servicos,
    inicio: inicio.toISOString(),
    total,
    usouPlano: aplicarPlano && cobreBanho,
    usouHidratacaoPlano: aplicarPlano && cobreHidratacao,
    usouBeneficioPlano: aplicarPlano,
    descontoPlano: aplicarPlano ? abatimentoTotal : 0,
    valorAPagar,
  };

  const linkWhatsapp = criarLinkWhatsapp(
    criarMensagemAgendamento({
      agendamento: {
        ...dadosAgendamento,
        remarcadoEm: remarcando ? 'agora' : undefined,
        remarcadoDeInicio: remarcando ? agendamentoOriginal?.inicio : undefined,
      },
      pet,
      tutor,
    })
  );

  const bloqueado = mutacao.isPending || horarioIndisponivel || !pet || (remarcando && !agendamentoOriginal);

  function confirmar(evento) {
    if (bloqueado) {
      evento.preventDefault();
      return;
    }

    const aoSucesso = (resultado) => {
      setConcluido(true);
      limpar();
      navigate(`/agenda/confirmado/${resultado.id}`, { replace: true });
    };

    if (remarcando) {
      remarcar.mutate(
        { idAnterior: rascunho.remarcarDeId, dados: dadosAgendamento },
        { onSuccess: aoSucesso }
      );
    } else {
      criar.mutate(dadosAgendamento, { onSuccess: aoSucesso });
    }
  }

  const mensagemErro =
    horarioIndisponivel || mutacao.error?.message === 'Horário indisponível'
      ? 'Esse horário acabou de ser ocupado. Volte e escolha outro.'
      : 'Não foi possível confirmar. Tente novamente.';

  return (
    <>
      <CabecalhoFoco
        titulo={remarcando ? 'Remarcar • Passo 4 de 4' : 'Agendar • Passo 4 de 4'}
        voltarPara="/agenda/horario"
        fecharPara={remarcando ? '/agendamentos' : '/'}
      />

      <Conteudo>
        <S.Coluna>
          <ProgressoPassos atual={4} />

          {remarcando && agendamentoOriginal && (
            <S.BannerRemarcar>
              Substituindo o agendamento anterior de{' '}
              <strong>{formatarDataHoraCurta(new Date(agendamentoOriginal.inicio))}</strong>.
            </S.BannerRemarcar>
          )}

          <div>
            <S.Titulo>{remarcando ? 'Revise o novo horário' : 'Revise e confirme'}</S.Titulo>
            <S.Subtitulo>Confira os detalhes antes de finalizar e enviar para o WhatsApp.</S.Subtitulo>
          </div>

          {(!pet || (remarcando && carregandoOriginal)) && <S.Aviso>Carregando...</S.Aviso>}

          {pet && (!remarcando || agendamentoOriginal) && (
            <>
              <S.Cartao>
                <S.PetLinha>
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
                  <div>
                    <S.NomePet>{pet.nome}</S.NomePet>
                    <S.RacaPet>
                      {pet.raca} • {rotulosPorte[pet.porte]}
                    </S.RacaPet>
                  </div>
                </S.PetLinha>

                <S.Linha>
                  <S.Rotulo>{remarcando ? 'Nova data e horário' : 'Data e horário'}</S.Rotulo>
                  <S.Valor>{formatarDataHora(inicio)}</S.Valor>
                </S.Linha>

                <S.ListaServicos>
                  {linhas.map((servico) => (
                    <S.Linha key={servico.id}>
                      <span>
                        {servico.nomeAgenda} (Porte {siglasPorte[pet.porte]})
                      </span>
                      <S.Preco>{formatarMoeda(calcularPreco(servico.id, pet.porte))}</S.Preco>
                    </S.Linha>
                  ))}
                </S.ListaServicos>

                {planoDisponivel && (
                  <S.Plano>
                    <S.PlanoEsquerda>
                      <S.Medalha>
                        <span className="material-symbols-outlined" aria-hidden="true">
                          workspace_premium
                        </span>
                      </S.Medalha>
                      <div>
                        <S.PlanoTitulo>Usar benefícios do {assinatura.plano}</S.PlanoTitulo>
                        <S.PlanoTexto>
                          Inclui {beneficiosAplicados} (abate {formatarMoeda(abatimentoTotal)})
                        </S.PlanoTexto>
                      </div>
                    </S.PlanoEsquerda>
                    <S.Caixa
                      type="checkbox"
                      checked={usarPlano}
                      onChange={(e) => setUsarPlano(e.target.checked)}
                    />
                  </S.Plano>
                )}

                <S.TotalLinha>
                  <S.TotalRotulo>Total a pagar na loja</S.TotalRotulo>
                  <S.TotalValor>{formatarMoeda(valorAPagar)}</S.TotalValor>
                </S.TotalLinha>
              </S.Cartao>

              {(mutacao.isError || horarioIndisponivel) && (
                <S.Erro role="alert">{mensagemErro}</S.Erro>
              )}

              <S.BarraFixa>
                <S.BarraInterna>
                  <S.ResumoBarra>
                    <S.RotuloBarra>Total a pagar na loja</S.RotuloBarra>
                    <S.ValorBarra>{formatarMoeda(valorAPagar)}</S.ValorBarra>
                  </S.ResumoBarra>

                  <S.BotaoConfirmar
                    href={bloqueado ? undefined : linkWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-disabled={bloqueado}
                    onClick={confirmar}
                  >
                    {mutacao.isPending
                      ? 'Confirmando...'
                      : remarcando
                        ? 'Confirmar remarcação'
                        : 'Confirmar agendamento'}
                  </S.BotaoConfirmar>
                </S.BarraInterna>
              </S.BarraFixa>
            </>
          )}
        </S.Coluna>
      </Conteudo>
    </>
  );
}