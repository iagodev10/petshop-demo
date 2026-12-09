import { useQuery } from '@tanstack/react-query';
import { adminService } from '../../services';

export function useAgendaDia(dataIso) {
  return useQuery({
    queryKey: ['admin', 'agenda', dataIso],
    queryFn: () => adminService.listarAgendaDia(dataIso),
    enabled: !!dataIso,
  });
}
