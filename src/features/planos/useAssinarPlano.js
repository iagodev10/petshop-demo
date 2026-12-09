import { useMutation, useQueryClient } from '@tanstack/react-query';
import { assinaturasService } from '../../services';

export function useAssinarPlano() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dados) => assinaturasService.assinar(dados),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assinatura'] });
      queryClient.invalidateQueries({ queryKey: ['pets'] });
    },
  });
}
