import { useMutation, useQueryClient } from '@tanstack/react-query';
import { assinaturasService } from '../../services';

export function useCancelarAssinatura() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => assinaturasService.cancelar(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assinatura'] });
    },
  });
}
