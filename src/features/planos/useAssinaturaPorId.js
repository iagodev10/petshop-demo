import { useQuery } from '@tanstack/react-query';
import { assinaturasService } from '../../services';

export function useAssinaturaPorId(id) {
  return useQuery({
    queryKey: ['assinatura', 'detalhe', id],
    queryFn: () => assinaturasService.buscar(id),
    enabled: !!id,
  });
}
