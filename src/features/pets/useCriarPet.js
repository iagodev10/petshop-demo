import { useMutation, useQueryClient } from '@tanstack/react-query';
import { petsService } from '../../services';

export function useCriarPet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dados) => petsService.criar(dados),
    // Depois de salvar, avisa que a lista ['pets'] está velha e deve ser buscada de novo
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['pets'] }),
  });
}