import { useQuery } from '@tanstack/react-query';
import { produtosService } from '../../services';

export function useProduto(id) {
  return useQuery({
    queryKey: ['produtos', id],
    queryFn: () => produtosService.buscar(id),
    enabled: !!id,
  });
}
