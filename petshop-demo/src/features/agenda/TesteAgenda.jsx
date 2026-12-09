import { addDays, format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { horariosDoDia, indexarOcupados } from '../../lib/horarios';
import { useHorariosOcupados } from './useHorariosOcupados';

export function TesteAgenda() {
  const { data, isLoading, isError } = useHorariosOcupados();

  if (isLoading) return <p>Carregando...</p>;
  if (isError) return <p>Erro ao carregar.</p>;

  const indice = indexarOcupados(data);
  const hoje = new Date();

  return (
    <ul>
      {Array.from({ length: 8 }, (_, i) => addDays(hoje, i)).map((dia) => {
        const livres = horariosDoDia(dia, indice)
          .filter((h) => h.livre)
          .map((h) => h.hora);

        return (
          <li key={dia.toISOString()}>
            {format(dia, 'EEE dd/MM', { locale: ptBR })}:{' '}
            {livres.length ? livres.join(', ') : 'sem vagas'}
          </li>
        );
      })}
    </ul>
  );
}