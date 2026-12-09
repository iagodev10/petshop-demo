import { useQuery } from '@tanstack/react-query';
import { tutorService } from '../../services';

export function useTutor() {
  return useQuery({
    queryKey: ['tutor'],
    queryFn: () => tutorService.obter(),
  });
}
