import { useQuery } from '@tanstack/react-query';
import { assinaturasService } from '../../services';

export function useAssinatura(petId) {
  return useQuery({
    queryKey: ['assinatura', petId],
    queryFn: () => assinaturasService.buscarDoPet(petId),
    enabled: !!petId,
  });
}