import { useQuery } from '@tanstack/react-query';
import { produtosService } from '../../services';

export function useProdutos() {
  return useQuery({
    queryKey: ['produtos'],
    queryFn: () => produtosService.listar(),
  });
}
