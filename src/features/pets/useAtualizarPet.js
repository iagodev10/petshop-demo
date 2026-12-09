import { useMutation, useQueryClient } from '@tanstack/react-query';
import { petsService } from '../../services';

export function useAtualizarPet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, dados }) => petsService.atualizar(id, dados),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['pets'] });
      queryClient.invalidateQueries({ queryKey: ['pets', id] });
      queryClient.invalidateQueries({ queryKey: ['tutor'] });
      queryClient.invalidateQueries({ queryKey: ['agendamentos'] });
      queryClient.invalidateQueries({ queryKey: ['assinatura'] });
    },
  });
}
