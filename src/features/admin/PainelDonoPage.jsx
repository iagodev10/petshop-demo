import { formatarMoeda } from '../../lib/formatarMoeda';
import { useAtualizarStatusAtendimento } from './useAtualizarStatusAtendimento';
import { usePainelAdmin } from './usePainelAdmin';
import * as S from './PainelDonoPage.styles';

export function PainelDonoPage() {
  const { data: painel, isLoading, isError } = usePainelAdmin();
  const atualizarStatus = useAtualizarStatusAtendimento();

  return (
    <S.Conteudo>
      <S.Topo>
        <div>
          <S.Referencia>
            Visão do negócio {painel ? `• ${painel.referenciaMes}` : ''}
          </S.Referencia>
          <S.Titulo>Painel do dono</S.Titulo>
        </div>

        <S.BotaoAgenda to="/admin/agenda">
          <span className="material-symbols-outlined" aria-hidden="true">
            calendar_today
          </span>
          Abrir agenda do dia
        </S.BotaoAgenda>
      </S.Topo>

      {isLoading && <S.Aviso>Carregando painel...</S.Aviso>}
      {isError && (
        <S.Aviso>Não foi possível carregar o painel. Tente novamente.</S.Aviso>
      )}

      {painel && (
        <>
          <S.GradeKpis>
            <S.CardKpi $destaque>
              <S.RotuloKpi $destaque>Receita prevista dos planos</S.RotuloKpi>
              <S.ValorKpi>{formatarMoeda(painel.kpis.receitaPlanos)}</S.ValorKpi>
              <S.DetalheKpi $tom="destaque">
                {painel.kpis.variacaoReceita}
              </S.DetalheKpi>
            </S.CardKpi>

            <S.CardKpi>
              <S.RotuloKpi>Assinantes ativos</S.RotuloKpi>
              <S.ValorKpi>{painel.kpis.assinantesAtivos} tutores</S.ValorKpi>
              <S.DetalheKpi $tom="sucesso">{painel.kpis.retencao}</S.DetalheKpi>
            </S.CardKpi>

            <S.CardKpi>
              <S.RotuloKpi>Banhos realizados no mês</S.RotuloKpi>
              <S.ValorKpi>{painel.kpis.banhosMes} banhos</S.ValorKpi>
              <S.DetalheKpi>
                {painel.kpis.agendadosHoje}{' '}
                {painel.kpis.agendadosHoje === 1 ? 'agendado para hoje' : 'agendados para hoje'}
              </S.DetalheKpi>
            </S.CardKpi>
          </S.GradeKpis>

          <S.GradePaineis>
            <S.Painel>
              <S.CabecalhoPainel>
                <S.TituloPainel>Próximos horários de hoje</S.TituloPainel>
                <S.LinkPainel to="/admin/agenda">Ver tudo</S.LinkPainel>
              </S.CabecalhoPainel>

              {painel.horariosHoje.length === 0 ? (
                <S.VazioPainel>Nenhum atendimento pendente para hoje.</S.VazioPainel>
              ) : (
                <S.ListaLinhas>
                  {painel.horariosHoje.map((item) => {
                    const emAtendimento = item.status === 'em_atendimento';
                    return (
                      <S.LinhaItem key={item.id}>
                        <S.EsquerdaHorario>
                          <S.Hora>{item.horario}</S.Hora>
                          <div>
                            <S.TituloItem>
                              {item.petNome} ({item.raca})
                            </S.TituloItem>
                            <S.SubtituloItem>
                              {item.servicos} • {item.tutorNome}
                              {item.plano ? ' • Plano Mensal' : ''}
                            </S.SubtituloItem>
                          </div>
                        </S.EsquerdaHorario>

                        <S.DireitaHorario>
                          <S.SeloStatus $ativo={emAtendimento}>
                            {emAtendimento ? 'Em atendimento' : 'Confirmado'}
                          </S.SeloStatus>

                          {!emAtendimento ? (
                            <S.BotaoAcaoAdmin
                              type="button"
                              disabled={atualizarStatus.isPending}
                              onClick={() =>
                                atualizarStatus.mutate({ id: item.id, status: 'em_atendimento' })
                              }
                            >
                              Iniciar
                            </S.BotaoAcaoAdmin>
                          ) : (
                            <S.BotaoAcaoAdmin
                              type="button"
                              $primario
                              disabled={atualizarStatus.isPending}
                              onClick={() =>
                                atualizarStatus.mutate({ id: item.id, status: 'concluido' })
                              }
                            >
                              Concluir
                            </S.BotaoAcaoAdmin>
                          )}
                        </S.DireitaHorario>
                      </S.LinhaItem>
                    );
                  })}
                </S.ListaLinhas>
              )}
            </S.Painel>

            <S.Painel>
              <S.CabecalhoPainel>
                <S.TituloPainel>Clientes para lembrar hoje</S.TituloPainel>
                <S.LinkPainel to="/lembretes">Abrir lembretes</S.LinkPainel>
              </S.CabecalhoPainel>

              <S.ListaLinhas>
                {painel.lembretesHoje.map((item) => (
                  <S.LinhaItem key={item.id}>
                    <div>
                      <S.TituloItem>
                        {item.petNome} • {item.tutorNome}
                      </S.TituloItem>
                      <S.SubtituloLembrete $destaque={item.destaque}>
                        {item.diasTexto}
                      </S.SubtituloLembrete>
                    </div>

                    <S.BotaoWhatsapp
                      to={
                        item.petId
                          ? `/lembretes/${item.petId}/previa`
                          : '/lembretes'
                      }
                      $destaque={item.destaque}
                    >
                      Enviar WhatsApp
                    </S.BotaoWhatsapp>
                  </S.LinhaItem>
                ))}
              </S.ListaLinhas>
            </S.Painel>
          </S.GradePaineis>
        </>
      )}
    </S.Conteudo>
  );
}
