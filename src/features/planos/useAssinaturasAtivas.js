import { useQuery } from '@tanstack/react-query';
import { assinaturasService } from '../../services';

export function useAssinaturasAtivas() {
  return useQuery({
    queryKey: ['assinatura', 'lista'],
    queryFn: () => assinaturasService.listarAtivas(),
  });
}
