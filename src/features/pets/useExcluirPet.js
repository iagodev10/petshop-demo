import { useMutation, useQueryClient } from '@tanstack/react-query';
import { petsService } from '../../services';

export function useExcluirPet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => petsService.excluir(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pets'] });
      queryClient.invalidateQueries({ queryKey: ['agendamentos'] });
      queryClient.invalidateQueries({ queryKey: ['agenda'] });
      queryClient.invalidateQueries({ queryKey: ['assinatura'] });
    },
  });
}
