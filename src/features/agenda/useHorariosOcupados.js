import { useQuery } from '@tanstack/react-query';
import { agendamentosService } from '../../services';

export function useHorariosOcupados(ignorarId = null) {
  return useQuery({
    queryKey: ['agenda', 'ocupados', ignorarId ?? null],
    queryFn: () => agendamentosService.horariosOcupados(ignorarId),
  });
}