import { useQuery } from '@tanstack/react-query';
import { galeriaService } from '../../services';

export function useGaleria() {
  return useQuery({
    queryKey: ['galeria'],
    queryFn: () => galeriaService.listar(),
  });
}
