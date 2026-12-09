import { useMutation, useQueryClient } from '@tanstack/react-query';
import { agendamentosService } from '../../services';

export function useCriarAgendamento() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dados) => agendamentosService.criar(dados),
    // Depois de salvar, as listas abaixo ficam velhas e são buscadas de novo:
    // pets (próximo banho), horários ocupados (Passo 3) e o saldo do plano
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['agendamentos'] });
      queryClient.invalidateQueries({ queryKey: ['pets'] });
      queryClient.invalidateQueries({ queryKey: ['agenda'] });
      queryClient.invalidateQueries({ queryKey: ['assinatura'] });
    },
  });
}