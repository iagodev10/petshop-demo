import { useQuery } from '@tanstack/react-query';
import { agendamentosService } from '../../services';

export function useMeusAgendamentos() {
  return useQuery({
    queryKey: ['agendamentos'],
    queryFn: () => agendamentosService.listar(),
  });
}
