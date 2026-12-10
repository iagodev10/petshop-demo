import { useMemo, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { format, isSameDay, parseISO, startOfMonth } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { CabecalhoFoco } from '../../components/layout/CabecalhoFoco';
import { Conteudo } from '../../components/layout/LayoutFoco.styles';
import { ProgressoPassos } from '../../components/ui/ProgressoPassos';
import { servicos } from '../../config/servicos';
import { formatarDataHoraCurta } from '../../lib/formatarData';
import { diaTemVaga, horariosDoDia, indexarOcupados } from '../../lib/horarios';
import { usePet } from '../pets/usePet';
import { useAgendamento } from './AgendamentoContext';
import { Calendario } from './Calendario';
import { useAgendamentoPorId } from './useAgendamentoPorId';
import { useHorariosOcupados } from './useHorariosOcupados';
import * as S from './EscolherHorarioPage.styles';

export function EscolherHorarioPage() {
  const navigate = useNavigate();
  const { rascunho, atualizar } = useAgendamento();
  const { data: pet, isError } = usePet(rascunho.petId);
  const { data: agendamentoOriginal, isError: erroOriginal } = useAgendamentoPorId(
    rascunho.remarcarDeId
  );
  const {
    data: ocupados,
    isLoading,
    isError: erroAgenda,
  } = useHorariosOcupados(rascunho.remarcarDeId);

  // No rascunho a data fica como texto ('2026-12-08'); aqui vira Date
  const dataSalva = rascunho.data ? parseISO(rascunho.data) : null;
  const [mes, setMes] = useState(() => startOfMonth(dataSalva ?? new Date()));
  const indice = useMemo(() => (ocupados ? indexarOcupados(ocupados) : null), [ocupados]);

  // Sem pet ou sem serviços escolhidos, volta ao passo que falta
  if (!rascunho.petId || isError) return <Navigate to="/agenda" replace />;
  if (rascunho.servicos.length === 0) return <Navigate to="/agenda/servicos" replace />;
  if (rascunho.remarcarDeId && erroOriginal) return <Navigate to="/agendamentos" replace />;

  // Só vale como escolhido se o dia ainda tiver vaga (a data salva pode ter ficado velha)
  const dia = dataSalva && indice && diaTemVaga(dataSalva, indice) ? dataSalva : null;
  const horarios = dia ? horariosDoDia(dia, indice) : [];
  const hora = horarios.some((h) => h.hora === rascunho.hora && h.livre) ? rascunho.hora : null;

  const nomesServicos = rascunho.servicos
    .map((id) => servicos.find((s) => s.id === id)?.nomeAgenda)
    .filter(Boolean)
    .join(' + ');

  const remarcando = !!rascunho.remarcarDeId;

  function escolherDia(novoDia) {
    if (dia && isSameDay(novoDia, dia)) return;
    // Trocar de dia limpa o horário, porque ele pode não existir no outro dia
    atualizar({ data: format(novoDia, 'yyyy-MM-dd'), hora: null });
  }

  return (
    <>
      <CabecalhoFoco
        titulo={remarcando ? 'Remarcar • Passo 3 de 4' : 'Agendar • Passo 3 de 4'}
        voltarPara={remarcando ? '/agendamentos' : '/agenda/servicos'}
        fecharPara={remarcando ? '/agendamentos' : '/'}
      />

      <Conteudo>
        <S.Coluna>
          <ProgressoPassos atual={3} />

          {remarcando && agendamentoOriginal && (
            <S.BannerRemarcar>
              Remarcando o horário atual de{' '}
              <strong>{formatarDataHoraCurta(new Date(agendamentoOriginal.inicio))}</strong>.
            </S.BannerRemarcar>
          )}

          <div>
            <S.Titulo>{remarcando ? 'Escolha a nova data e horário' : 'Escolha data e horário'}</S.Titulo>
            <S.Subtitulo>
              Horários disponíveis para {pet ? pet.nome : '...'} • {nomesServicos}.
            </S.Subtitulo>
          </div>

          {isLoading && <S.Aviso>Carregando horários...</S.Aviso>}
          {erroAgenda && <S.Aviso>Não foi possível carregar os horários. Tente novamente.</S.Aviso>}

          {indice && (
            <>
              <Calendario
                mes={mes}
                onMudarMes={setMes}
                selecionado={dia}
                indice={indice}
                onEscolher={escolherDia}
              />

              <S.SecaoHorarios>
                {dia ? (
                  <>
                    <S.TituloHorarios>
                      Horários para {format(dia, 'EEEE, dd/MM', { locale: ptBR })}
                    </S.TituloHorarios>
                    <S.GradeHorarios>
                      {horarios.map((h) => (
                        <S.Horario
                          key={h.hora}
                          type="button"
                          disabled={!h.livre}
                          aria-pressed={h.hora === hora}
                          $ativo={h.hora === hora}
                          onClick={() => atualizar({ hora: h.hora })}
                        >
                          {h.hora}
                        </S.Horario>
                      ))}
                    </S.GradeHorarios>
                  </>
                ) : (
                  <S.Aviso>Escolha um dia no calendário para ver os horários.</S.Aviso>
                )}
              </S.SecaoHorarios>
            </>
          )}

          <S.Rodape>
            <S.BarraInterna>
              <S.ResumoBarra>
                <S.RotuloBarra>Passo 3 de 4</S.RotuloBarra>
                <S.ValorBarra>
                  {dia && hora
                    ? `${format(dia, 'EEE, dd/MM', { locale: ptBR })} às ${hora}`
                    : dia
                      ? `${format(dia, 'EEE, dd/MM', { locale: ptBR })} • escolha o horário`
                      : 'Escolha um dia e horário'}
                </S.ValorBarra>
              </S.ResumoBarra>

              <S.BotaoContinuar
                type="button"
                disabled={!dia || !hora}
                onClick={() => navigate('/agenda/revisao')}
              >
                Revisar agendamento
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