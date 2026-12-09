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

// Classifica a situação do pet para a tela de Lembretes de banho.
// Devolve { status: 'agendado'|'atrasado'|'ideal'|'em_dia'|'sem_registro', dias, referencia }.
export function calcularLembretePet(pet) {
  const hoje = new Date();

  if (pet.proximoAgendamento) {
    const proximo = new Date(pet.proximoAgendamento);
    const dias = Math.max(0, differenceInCalendarDays(proximo, hoje));
    return { status: 'agendado', dias, referencia: proximo };
  }

  if (pet.ultimoBanho) {
    const ultimo = new Date(pet.ultimoBanho);
    const dias = Math.max(0, differenceInCalendarDays(hoje, ultimo));
    if (dias >= loja.intervaloBanhoDias + 15) {
      return { status: 'atrasado', dias, referencia: ultimo };
    }
    if (dias >= loja.intervaloBanhoDias) {
      return { status: 'ideal', dias, referencia: ultimo };
    }
    return { status: 'em_dia', dias, referencia: ultimo };
  }

  return { status: 'sem_registro', dias: null, referencia: null };
}