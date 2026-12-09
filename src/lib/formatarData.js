import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

// formatarDataHora(data) -> "Terça-feira, 08/12 às 11:30"
export function formatarDataHora(data) {
  const dia = format(data, 'EEEE, dd/MM', { locale: ptBR });
  return `${dia.charAt(0).toUpperCase()}${dia.slice(1)} às ${format(data, 'HH:mm')}`;
}

// formatarDataHoraCurta(data) -> "08/12 às 11:30"
export function formatarDataHoraCurta(data) {
  return format(data, "dd/MM 'às' HH:mm", { locale: ptBR });
}