import { useEffect, useMemo, useState } from 'react';
import { addDays, format, isToday, subDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useAgendaDia } from './useAgendaDia';
import { useAtualizarStatusAtendimento } from './useAtualizarStatusAtendimento';
import * as S from './AgendaDiaPage.styles';

const rotulosStatus = {
  concluido: 'Concluído',
  em_atendimento: 'Em atendimento',
  confirmado: 'Confirmado',
  cancelado: 'Cancelado',
};

const filtros = [
  { id: 'todos', label: 'Todos' },
  { id: 'pendentes', label: 'Pendentes' },
  { id: 'concluidos', label: 'Concluídos' },
];

function capitalizar(texto) {
  if (!texto) return '';
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function formatarCabecalhoData(data) {
  const diaSemana = capitalizar(format(data, 'EEEE', { locale: ptBR }));
  const diaMes = format(data, 'dd', { locale: ptBR });
  const mes = capitalizar(format(data, 'MMMM', { locale: ptBR }));
  const ano = format(data, 'yyyy', { locale: ptBR });
  return `${diaSemana} • ${diaMes} de ${mes} de ${ano}`;
}

export function AgendaDiaPage() {
  const [dataSelecionada, setDataSelecionada] = useState(() => new Date());
  const [filtro, setFiltro] = useState('todos');
  const [paraCancelar, setParaCancelar] = useState(null);

  const dataIso = format(dataSelecionada, 'yyyy-MM-dd');
  const { data: itens, isLoading, isError } = useAgendaDia(dataIso);
  const atualizarStatus = useAtualizarStatusAtendimento();

  const ehHoje = isToday(dataSelecionada);
  const etiquetaCurta = ehHoje
    ? `Hoje, ${format(dataSelecionada, 'dd/MM')}`
    : format(dataSelecionada, 'dd/MM/yyyy');

  const contagem = useMemo(() => {
    const lista = itens ?? [];
    return {
      ativos: lista.filter((i) => i.status !== 'cancelado').length,
      emAtendimento: lista.filter((i) => i.status === 'em_atendimento').length,
      concluidos: lista.filter((i) => i.status === 'concluido').length,
    };
  }, [itens]);

  const filtrados = useMemo(() => {
    const lista = itens ?? [];
    if (filtro === 'pendentes') {
      return lista.filter((i) => i.status === 'confirmado' || i.status === 'em_atendimento');
    }
    if (filtro === 'concluidos') {
      return lista.filter((i) => i.status === 'concluido');
    }
    return lista;
  }, [itens, filtro]);

  useEffect(() => {
    if (!paraCancelar) return;
    function aoPressionar(evento) {
      if (evento.key === 'Escape' && !atualizarStatus.isPending) {
        setParaCancelar(null);
      }
    }
    window.addEventListener('keydown', aoPressionar);
    return () => window.removeEventListener('keydown', aoPressionar);
  }, [paraCancelar, atualizarStatus.isPending]);

  function confirmarCancelamento() {
    if (!paraCancelar) return;
    atualizarStatus.mutate(
      { id: paraCancelar.id, status: 'cancelado' },
      { onSuccess: () => setParaCancelar(null) }
    );
  }

  return (
    <S.Conteudo>
      <S.Topo>
        <div>
          <S.DataExtenso>{formatarCabecalhoData(dataSelecionada)}</S.DataExtenso>
          <S.Titulo>Agenda do dia</S.Titulo>
        </div>

        <S.SeletorDia>
          {!ehHoje && (
            <S.BotaoHoje type="button" onClick={() => setDataSelecionada(new Date())}>
              Hoje
            </S.BotaoHoje>
          )}

          <S.BotaoDia
            type="button"
            aria-label="Dia anterior"
            onClick={() => setDataSelecionada((atual) => subDays(atual, 1))}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              chevron_left
            </span>
          </S.BotaoDia>

          <S.EtiquetaDia>{etiquetaCurta}</S.EtiquetaDia>

          <S.BotaoDia
            type="button"
            aria-label="Próximo dia"
            onClick={() => setDataSelecionada((atual) => addDays(atual, 1))}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              chevron_right
            </span>
          </S.BotaoDia>
        </S.SeletorDia>
      </S.Topo>

      {!isLoading && !isError && (itens?.length ?? 0) > 0 && (
        <S.BarraFiltros>
          <S.Filtros role="tablist" aria-label="Filtrar atendimentos do dia">
            {filtros.map((f) => (
              <S.BotaoFiltro
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filtro === f.id}
                $ativo={filtro === f.id}
                onClick={() => setFiltro(f.id)}
              >
                {f.label}
              </S.BotaoFiltro>
            ))}
          </S.Filtros>

          <S.ResumoDia>
            {contagem.ativos} ativos • {contagem.emAtendimento} em atendimento •{' '}
            {contagem.concluidos} concluídos
          </S.ResumoDia>
        </S.BarraFiltros>
      )}

      <S.CartaoLista>
        {isLoading && <S.Aviso>Carregando agenda do dia...</S.Aviso>}
        {isError && (
          <S.Aviso>Não foi possível carregar a agenda. Tente novamente.</S.Aviso>
        )}

        {!isLoading && !isError && filtrados.length === 0 && (
          <S.Aviso>
            {(itens?.length ?? 0) === 0
              ? 'Nenhum atendimento agendado para este dia.'
              : 'Nenhum atendimento neste filtro.'}
          </S.Aviso>
        )}

        {!isLoading &&
          !isError &&
          filtrados.map((item) => (
            <S.ItemAgenda
              key={item.id}
              $emAndamento={item.status === 'em_atendimento'}
            >
              <S.Esquerda>
                <S.Hora>{item.horario}</S.Hora>
                <div>
                  <S.TituloPet>
                    {item.petNome} ({item.raca}) • {item.porte}
                  </S.TituloPet>
                  <S.DetalhePet>
                    {item.servicos}
                    {item.plano ? ' (Plano Mensal)' : ''} • Tutor(a): {item.tutorNome}
                  </S.DetalhePet>
                </div>
              </S.Esquerda>

              <S.Direita>
                <S.BadgeStatus $status={item.status}>
                  {rotulosStatus[item.status] ?? 'Confirmado'}
                </S.BadgeStatus>

                {item.status === 'confirmado' && (
                  <>
                    <S.BotaoAcao
                      type="button"
                      disabled={atualizarStatus.isPending}
                      onClick={() =>
                        atualizarStatus.mutate({ id: item.id, status: 'em_atendimento' })
                      }
                    >
                      Iniciar
                    </S.BotaoAcao>
                    <S.BotaoAcao
                      type="button"
                      $primario
                      disabled={atualizarStatus.isPending}
                      onClick={() =>
                        atualizarStatus.mutate({ id: item.id, status: 'concluido' })
                      }
                    >
                      Concluir
                    </S.BotaoAcao>
                    <S.BotaoAcao
                      type="button"
                      $perigo
                      disabled={atualizarStatus.isPending}
                      onClick={() => setParaCancelar(item)}
                    >
                      Cancelar
                    </S.BotaoAcao>
                  </>
                )}

                {item.status === 'em_atendimento' && (
                  <S.BotaoAcao
                    type="button"
                    $primario
                    disabled={atualizarStatus.isPending}
                    onClick={() =>
                      atualizarStatus.mutate({ id: item.id, status: 'concluido' })
                    }
                  >
                    Concluir
                  </S.BotaoAcao>
                )}
              </S.Direita>
            </S.ItemAgenda>
          ))}
      </S.CartaoLista>

      {paraCancelar && (
        <S.ModalFundo
          role="dialog"
          aria-modal="true"
          aria-labelledby="titulo-cancelar-admin"
          onClick={() => {
            if (!atualizarStatus.isPending) setParaCancelar(null);
          }}
        >
          <S.ModalCartao onClick={(e) => e.stopPropagation()}>
            <S.ModalTitulo id="titulo-cancelar-admin">
              Cancelar atendimento de {paraCancelar.petNome}?
            </S.ModalTitulo>
            <S.ModalTexto>
              O horário das {paraCancelar.horario} voltará a ficar disponível na agenda e
              eventuais créditos do plano serão devolvidos ao tutor.
            </S.ModalTexto>

            <S.ModalAcoes>
              <S.BotaoManter
                type="button"
                disabled={atualizarStatus.isPending}
                onClick={() => setParaCancelar(null)}
              >
                Voltar
              </S.BotaoManter>
              <S.BotaoConfirmarCancelar
                type="button"
                disabled={atualizarStatus.isPending}
                onClick={confirmarCancelamento}
              >
                {atualizarStatus.isPending ? 'Cancelando...' : 'Sim, cancelar'}
              </S.BotaoConfirmarCancelar>
            </S.ModalAcoes>
          </S.ModalCartao>
        </S.ModalFundo>
      )}
    </S.Conteudo>
  );
}
