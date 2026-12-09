import { useQuery } from '@tanstack/react-query';
import { adminService } from '../../services';

export function usePainelAdmin() {
  return useQuery({
    queryKey: ['admin', 'painel'],
    queryFn: () => adminService.obterPainel(),
  });
}
