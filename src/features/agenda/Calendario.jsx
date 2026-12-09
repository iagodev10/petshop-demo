import {
  addDays,
  addMonths,
  format,
  getDay,
  getDaysInMonth,
  isBefore,
  isSameDay,
  startOfDay,
  startOfMonth,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { agenda } from '../../config/agenda';
import { diaTemVaga } from '../../lib/horarios';
import * as S from './Calendario.styles';

const diasDaSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

// mes: qualquer data do mês exibido | selecionado: Date ou null
// indice: horários ocupados (de indexarOcupados) | onEscolher(dia): clique num dia
export function Calendario({ mes, onMudarMes, selecionado, indice, onEscolher }) {
  const agora = new Date();
  const hoje = startOfDay(agora);
  const limite = addMonths(hoje, agenda.mesesAFrente);

  const primeiro = startOfMonth(mes);
  const dias = Array.from({ length: getDaysInMonth(primeiro) }, (_, i) => addDays(primeiro, i));

  const podeVoltar = primeiro > startOfMonth(hoje);
  const podeAvancar = primeiro < startOfMonth(limite);

  return (
    <S.Cartao>
      <S.Topo>
        <S.Mes>{format(primeiro, 'MMMM yyyy', { locale: ptBR })}</S.Mes>
        <S.Setas>
          <S.Seta
            type="button"
            aria-label="Mês anterior"
            disabled={!podeVoltar}
            onClick={() => onMudarMes(addMonths(primeiro, -1))}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              chevron_left
            </span>
          </S.Seta>
          <S.Seta
            type="button"
            aria-label="Próximo mês"
            disabled={!podeAvancar}
            onClick={() => onMudarMes(addMonths(primeiro, 1))}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              chevron_right
            </span>
          </S.Seta>
        </S.Setas>
      </S.Topo>

      <S.Grade>
        {diasDaSemana.map((nome) => (
          <S.NomeDia key={nome}>{nome}</S.NomeDia>
        ))}
      </S.Grade>

      <S.Grade>
        {/* Espaços vazios até o primeiro dia cair na coluna certa da semana */}
        {Array.from({ length: getDay(primeiro) }, (_, i) => (
          <span key={`vazio-${i}`} />
        ))}

        {dias.map((dia) => {
          const passado = isBefore(dia, hoje);
          const disponivel = !passado && dia <= limite && diaTemVaga(dia, indice, agora);
          const ativo = selecionado ? isSameDay(dia, selecionado) : false;

          return (
            <S.Dia
              key={dia.toISOString()}
              type="button"
              disabled={!disponivel}
              aria-pressed={ativo}
              aria-label={format(dia, "d 'de' MMMM", { locale: ptBR })}
              $ativo={ativo}
              $passado={passado}
              onClick={() => onEscolher(dia)}
            >
              {format(dia, 'd')}
            </S.Dia>
          );
        })}
      </S.Grade>
    </S.Cartao>
  );
}