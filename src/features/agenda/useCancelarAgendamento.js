import { useMutation, useQueryClient } from '@tanstack/react-query';
import { agendamentosService } from '../../services';

export function useCancelarAgendamento() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => agendamentosService.cancelar(id),
    // Ao cancelar: atualiza a lista, o próximo banho do pet, libera o horário e devolve o saldo do plano
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['agendamentos'] });
      queryClient.invalidateQueries({ queryKey: ['pets'] });
      queryClient.invalidateQueries({ queryKey: ['agenda'] });
      queryClient.invalidateQueries({ queryKey: ['assinatura'] });
    },
  });
}
