import { useQuery } from '@tanstack/react-query';
import { petsService } from '../../services';

// Busca UM pet. O "enabled" evita buscar enquanto o id ainda não existe.
export function usePet(id) {
  return useQuery({
    queryKey: ['pets', id],
    queryFn: () => petsService.buscar(id),
    enabled: !!id,
  });
}