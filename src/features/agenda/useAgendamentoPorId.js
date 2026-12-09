import { useQuery } from '@tanstack/react-query';
import { agendamentosService } from '../../services';

// Busca UM agendamento pelo id (nome diferente de useAgendamento, que é o contexto do rascunho)
export function useAgendamentoPorId(id) {
  return useQuery({
    queryKey: ['agendamentos', id],
    queryFn: () => agendamentosService.buscar(id),
    enabled: !!id,
  });
}
