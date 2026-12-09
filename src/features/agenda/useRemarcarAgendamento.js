import { useMutation, useQueryClient } from '@tanstack/react-query';
import { agendamentosService } from '../../services';

export function useRemarcarAgendamento() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ idAnterior, dados }) => agendamentosService.remarcar(idAnterior, dados),
    onSuccess: (_, { idAnterior }) => {
      queryClient.invalidateQueries({ queryKey: ['agendamentos'] });
      queryClient.invalidateQueries({ queryKey: ['agendamento', idAnterior] });
      queryClient.invalidateQueries({ queryKey: ['pets'] });
      queryClient.invalidateQueries({ queryKey: ['agenda'] });
      queryClient.invalidateQueries({ queryKey: ['assinatura'] });
    },
  });
}
