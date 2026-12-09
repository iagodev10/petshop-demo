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

// formatarDataDiaHora(data) -> "Terça, 08/12 • 11:30"
export function formatarDataDiaHora(data) {
  const diaSemana = format(data, 'EEEE', { locale: ptBR }).replace('-feira', '');
  const capitalizado = `${diaSemana.charAt(0).toUpperCase()}${diaSemana.slice(1)}`;
  return `${capitalizado}, ${format(data, "dd/MM '•' HH:mm", { locale: ptBR })}`;
}

// formatarDataCurta(data) -> "10/11/2026"
export function formatarDataCurta(data) {
  return format(data, 'dd/MM/yyyy', { locale: ptBR });
}