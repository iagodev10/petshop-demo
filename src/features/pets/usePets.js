import { useQuery } from '@tanstack/react-query';
import { petsService } from '../../services';

export function usePets() {
  return useQuery({
    queryKey: ['pets'],
    queryFn: () => petsService.listar(),
  });
}