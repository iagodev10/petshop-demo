import { useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '../../services';

export function useAtualizarStatusAtendimento() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }) => adminService.atualizarStatusAtendimento(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin'] });
      queryClient.invalidateQueries({ queryKey: ['agendamentos'] });
      queryClient.invalidateQueries({ queryKey: ['pets'] });
      queryClient.invalidateQueries({ queryKey: ['agenda'] });
      queryClient.invalidateQueries({ queryKey: ['assinatura'] });
    },
  });
}
