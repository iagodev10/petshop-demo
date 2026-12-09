import { useState } from 'react';
import { addDays, format, isToday, subDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useAgendaDia } from './useAgendaDia';
import * as S from './AgendaDiaPage.styles';

const rotulosStatus = {
  concluido: 'Concluído',
  em_atendimento: 'Em atendimento',
  confirmado: 'Confirmado',
};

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
  const dataIso = format(dataSelecionada, 'yyyy-MM-dd');
  const { data: itens, isLoading, isError } = useAgendaDia(dataIso);

  const etiquetaCurta = isToday(dataSelecionada)
    ? `Hoje, ${format(dataSelecionada, 'dd/MM')}`
    : format(dataSelecionada, 'dd/MM/yyyy');

  return (
    <S.Conteudo>
      <S.Topo>
        <div>
          <S.DataExtenso>{formatarCabecalhoData(dataSelecionada)}</S.DataExtenso>
          <S.Titulo>Agenda do dia</S.Titulo>
        </div>

        <S.SeletorDia>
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

      <S.CartaoLista>
        {isLoading && <S.Aviso>Carregando agenda do dia...</S.Aviso>}
        {isError && (
          <S.Aviso>Não foi possível carregar a agenda. Tente novamente.</S.Aviso>
        )}

        {!isLoading && !isError && (itens?.length ?? 0) === 0 && (
          <S.Aviso>Nenhum atendimento agendado para este dia.</S.Aviso>
        )}

        {!isLoading &&
          !isError &&
          (itens ?? []).map((item) => (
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
                    {item.plano ? ' (Plano Mensal)' : ''} • Tutora: {item.tutorNome}
                  </S.DetalhePet>
                </div>
              </S.Esquerda>

              <S.BadgeStatus $status={item.status}>
                {rotulosStatus[item.status] ?? 'Confirmado'}
              </S.BadgeStatus>
            </S.ItemAgenda>
          ))}
      </S.CartaoLista>
    </S.Conteudo>
  );
}
