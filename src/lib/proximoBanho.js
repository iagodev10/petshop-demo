import { differenceInCalendarDays, format } from 'date-fns';
import { loja } from '../config/loja';

// Decide o que mostrar no bloco "Próximo banho" de um pet.
// Devolve { texto, tom }. O tom ('agendado', 'atrasado' ou 'neutro') define a cor.
export function descreverProximoBanho(pet) {
  // 1) Tem banho agendado: mostra data e hora, ex.: "12/12 • 14h00"
  if (pet.proximoAgendamento) {
    return {
      texto: format(new Date(pet.proximoAgendamento), "dd/MM • HH'h'mm"),
      tom: 'agendado',
    };
  }

  // 2) Sem agendamento, mas o último banho já passou do intervalo: atrasado
  if (pet.ultimoBanho) {
    const dias = differenceInCalendarDays(new Date(), new Date(pet.ultimoBanho));
    if (dias > loja.intervaloBanhoDias) {
      return { texto: `Atrasado (${dias} dias)`, tom: 'atrasado' };
    }
  }

  // 3) Nenhum dos casos
  return { texto: 'Sem agendamento', tom: 'neutro' };
}