import { useQuery } from '@tanstack/react-query';
import { agendamentosService } from '../../services';

export function useHorariosOcupados() {
  return useQuery({
    queryKey: ['agenda', 'ocupados'],
    queryFn: () => agendamentosService.horariosOcupados(),
  });
}