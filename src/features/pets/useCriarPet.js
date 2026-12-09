import { useMutation, useQueryClient } from '@tanstack/react-query';
import { petsService } from '../../services';

export function useCriarPet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dados) => petsService.criar(dados),
    // Depois de salvar, atualiza a lista de pets e os dados do tutor
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pets'] });
      queryClient.invalidateQueries({ queryKey: ['tutor'] });
    },
  });
}