import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { servicos } from '../../config/servicos';
import { formatarDataHoraCurta } from '../../lib/formatarData';
import { criarLinkWhatsapp, criarMensagemCancelamento } from '../../lib/whatsapp';
import { usePets } from '../pets/usePets';
import { useTutor } from '../pets/useTutor';
import { AgendamentoCard } from './AgendamentoCard';
import { useAgendamento } from './AgendamentoContext';
import { useCancelarAgendamento } from './useCancelarAgendamento';
import { useMeusAgendamentos } from './useMeusAgendamentos';
import * as S from './MeusAgendamentosPage.styles';

const HORAS_LIMITE_GRATIS = 4;

function rotuloServicos(ids = []) {
  return (
    ids
      .map((id) => servicos.find((s) => s.id === id)?.nome)
      .filter(Boolean)
      .join(' + ') || 'Atendimento pet'
  );
}

export function MeusAgendamentosPage() {
  const navigate = useNavigate();
  const { atualizar, limpar } = useAgendamento();
  const { data: agendamentos, isLoading, isError } = useMeusAgendamentos();
  const { data: pets } = usePets();
  const { data: tutor } = useTutor();
  const cancelar = useCancelarAgendamento();

  const [aba, setAba] = useState('proximos');
  const [paraCancelar, setParaCancelar] = useState(null);
  const [ultimoCancelado, setUltimoCancelado] = useState(null);
  const [agoraCancelamento, setAgoraCancelamento] = useState(0);
  const [agora] = useState(() => Date.now());

  // Dicionário { [petId]: pet } para achar o pet de cada agendamento rapidamente
  const petsPorId = useMemo(() => {
    const mapa = {};
    for (const pet of pets ?? []) {
      mapa[pet.id] = pet;
    }
    return mapa;
  }, [pets]);

  // Separa próximos (confirmados e futuros) do histórico (passados, concluídos ou cancelados)
  const { proximos, historico } = useMemo(() => {
    const listaProximos = [];
    const listaHistorico = [];

    for (const item of agendamentos ?? []) {
      const ehFuturo = new Date(item.inicio).getTime() >= agora;
      if (item.status === 'em_atendimento' || (item.status === 'confirmado' && ehFuturo)) {
        listaProximos.push(item);
      } else {
        listaHistorico.push(item);
      }
    }

    listaProximos.sort((a, b) => new Date(a.inicio) - new Date(b.inicio));
    listaHistorico.sort((a, b) => new Date(b.inicio) - new Date(a.inicio));

    return { proximos: listaProximos, historico: listaHistorico };
  }, [agendamentos, agora]);

  // Fecha o modal com Escape quando não está enviando o cancelamento
  useEffect(() => {
    if (!paraCancelar) return;
    function aoPressionar(evento) {
      if (evento.key === 'Escape' && !cancelar.isPending) {
        setParaCancelar(null);
      }
    }
    window.addEventListener('keydown', aoPressionar);
    return () => window.removeEventListener('keydown', aoPressionar);
  }, [paraCancelar, cancelar.isPending]);

  function remarcar(agendamento) {
    // Preenche o rascunho com o ID original para substituir sem duplicar
    atualizar({
      petId: agendamento.petId,
      servicos: agendamento.servicos,
      data: null,
      hora: null,
      remarcarDeId: agendamento.id,
    });
    navigate('/agenda/horario');
  }

  function abrirModalCancelamento(agendamento) {
    cancelar.reset();
    setAgoraCancelamento(Date.now());
    setParaCancelar(agendamento);
  }

  const horasRestantes = paraCancelar
    ? (new Date(paraCancelar.inicio).getTime() - agoraCancelamento) / (1000 * 60 * 60)
    : 0;
  const foraJanelaGratis = paraCancelar ? horasRestantes < HORAS_LIMITE_GRATIS : false;

  const petParaCancelar = paraCancelar ? petsPorId[paraCancelar.petId] : null;
  const linkWhatsappCancelamento = paraCancelar
    ? criarLinkWhatsapp(
        criarMensagemCancelamento({
          agendamento: paraCancelar,
          pet: petParaCancelar,
          tutor,
          foraJanelaGratis,
        })
      )
    : '#';

  function confirmarCancelamento(evento) {
    if (!paraCancelar || cancelar.isPending) {
      evento.preventDefault();
      return;
    }

    const nomePet = petParaCancelar?.nome ?? 'seu pet';
    const link = linkWhatsappCancelamento;

    cancelar.mutate(paraCancelar.id, {
      onSuccess: () => {
        setParaCancelar(null);
        setUltimoCancelado({ nomePet, linkWhatsapp: link });
      },
    });
  }

  return (
    <S.Pagina>
      <S.Cabecalho>
        <div>
          <S.Titulo>Meus agendamentos</S.Titulo>
          <S.Subtitulo>Acompanhe os banhos marcados ou consulte o histórico.</S.Subtitulo>
        </div>

        <S.BotaoNovo to="/agenda" onClick={limpar}>
          <span className="material-symbols-outlined" aria-hidden="true">
            add
          </span>
          Novo agendamento
        </S.BotaoNovo>
      </S.Cabecalho>

      {ultimoCancelado && (
        <S.BannerCancelado role="status">
          <S.BannerTexto>
            Agendamento de <strong>{ultimoCancelado.nomePet}</strong> cancelado e enviado para o
            WhatsApp.
          </S.BannerTexto>
          <S.BannerAcoes>
            <S.BannerLink
              href={ultimoCancelado.linkWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Reenviar no WhatsApp
            </S.BannerLink>
            <S.BannerFechar
              type="button"
              aria-label="Fechar aviso"
              onClick={() => setUltimoCancelado(null)}
            >
              Fechar
            </S.BannerFechar>
          </S.BannerAcoes>
        </S.BannerCancelado>
      )}

      <S.Abas role="tablist" aria-label="Filtrar agendamentos">
        <S.Aba
          type="button"
          role="tab"
          aria-selected={aba === 'proximos'}
          $ativa={aba === 'proximos'}
          onClick={() => setAba('proximos')}
        >
          Próximos
        </S.Aba>
        <S.Aba
          type="button"
          role="tab"
          aria-selected={aba === 'historico'}
          $ativa={aba === 'historico'}
          onClick={() => setAba('historico')}
        >
          Histórico
        </S.Aba>
      </S.Abas>

      {isLoading && <S.Aviso>Carregando seus agendamentos...</S.Aviso>}
      {isError && (
        <S.Aviso>Não foi possível carregar seus agendamentos. Tente novamente.</S.Aviso>
      )}

      {!isLoading && !isError && aba === 'proximos' && (
        <S.Lista role="tabpanel" aria-label="Próximos agendamentos">
          {proximos.length === 0 ? (
            <S.Vazio>
              <S.VazioTexto>Você não tem agendamentos marcados no momento.</S.VazioTexto>
              <S.BotaoNovo to="/agenda" onClick={limpar}>
                Agendar agora
              </S.BotaoNovo>
            </S.Vazio>
          ) : (
            proximos.map((agendamento) => (
              <AgendamentoCard
                key={agendamento.id}
                agendamento={agendamento}
                pet={petsPorId[agendamento.petId]}
                tutor={tutor}
                onRemarcar={remarcar}
                onCancelar={abrirModalCancelamento}
              />
            ))
          )}
        </S.Lista>
      )}

      {!isLoading && !isError && aba === 'historico' && (
        <S.Lista role="tabpanel" aria-label="Histórico de agendamentos">
          {historico.length === 0 ? (
            <S.Vazio>
              <S.VazioTexto>Você ainda não tem histórico de agendamentos.</S.VazioTexto>
            </S.Vazio>
          ) : (
            historico.map((agendamento) => (
              <AgendamentoCard
                key={agendamento.id}
                agendamento={agendamento}
                pet={petsPorId[agendamento.petId]}
                tutor={tutor}
                historico
              />
            ))
          )}
        </S.Lista>
      )}

      {paraCancelar && (
        <S.ModalFundo
          role="dialog"
          aria-modal="true"
          aria-labelledby="titulo-cancelar"
          onClick={() => {
            if (!cancelar.isPending) setParaCancelar(null);
          }}
        >
          <S.ModalCartao onClick={(e) => e.stopPropagation()}>
            <S.ModalTitulo id="titulo-cancelar">Cancelar agendamento?</S.ModalTitulo>

            <S.ModalResumo>
              <S.ModalResumoLinha>
                <S.ModalResumoRotulo>Pet</S.ModalResumoRotulo>
                <S.ModalResumoValor>{petParaCancelar?.nome ?? 'Pet'}</S.ModalResumoValor>
              </S.ModalResumoLinha>
              <S.ModalResumoLinha>
                <S.ModalResumoRotulo>Serviços</S.ModalResumoRotulo>
                <S.ModalResumoValor>{rotuloServicos(paraCancelar.servicos)}</S.ModalResumoValor>
              </S.ModalResumoLinha>
              <S.ModalResumoLinha>
                <S.ModalResumoRotulo>Horário</S.ModalResumoRotulo>
                <S.ModalResumoValor>
                  {formatarDataHoraCurta(new Date(paraCancelar.inicio))}
                </S.ModalResumoValor>
              </S.ModalResumoLinha>
            </S.ModalResumo>

            {foraJanelaGratis ? (
              <S.ModalAviso role="note">
                Faltam menos de 4 horas para o horário marcado. Cancelamentos em cima da hora
                podem estar sujeitos a cobrança na loja conforme a política de no-show.
              </S.ModalAviso>
            ) : (
              <S.ModalTexto>
                Você está dentro do prazo gratuito (até 4 horas antes).{' '}
                {(paraCancelar.usouPlano || paraCancelar.usouHidratacaoPlano) &&
                  'Os créditos do seu plano usados neste agendamento serão devolvidos automaticamente.'}
              </S.ModalTexto>
            )}

            {cancelar.isError && (
              <S.ModalErro role="alert">
                Não foi possível cancelar o agendamento. Tente novamente.
              </S.ModalErro>
            )}

            <S.ModalAcoes>
              <S.BotaoManter
                type="button"
                disabled={cancelar.isPending}
                onClick={() => setParaCancelar(null)}
              >
                Manter horário
              </S.BotaoManter>
              <S.BotaoConfirmarCancelamento
                href={cancelar.isPending ? undefined : linkWhatsappCancelamento}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={cancelar.isPending}
                onClick={confirmarCancelamento}
              >
                {cancelar.isPending ? 'Cancelando...' : 'Sim, cancelar'}
              </S.BotaoConfirmarCancelamento>
            </S.ModalAcoes>
          </S.ModalCartao>
        </S.ModalFundo>
      )}
    </S.Pagina>
  );
}
