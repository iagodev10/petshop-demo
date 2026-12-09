import { format } from 'date-fns';
import { agenda } from '../config/agenda';

// Transforma uma data em um texto único por horário: "2026-12-10 09:00"
const chaveHorario = (data) => format(data, 'yyyy-MM-dd HH:mm');

// Recebe a lista de horários ocupados (texto ISO) e conta quantos há em cada um:
// { '2026-12-10 09:00': 1, ... }. Deixa a consulta de cada horário rápida.
export function indexarOcupados(listaISO) {
  const indice = {};
  listaISO.forEach((iso) => {
    const chave = chaveHorario(new Date(iso));
    indice[chave] = (indice[chave] ?? 0) + 1;
  });
  return indice;
}

// Devolve os horários de UM dia: [{ hora: '09:00', livre: true }, ...]
// Dia fechado (ex.: domingo) devolve lista vazia.
// Fica indisponível o horário que já passou ou que já está lotado.
export function horariosDoDia(dia, indice, agora = new Date()) {
  if (!agenda.diasAbertos.includes(dia.getDay())) return [];

  return agenda.horarios.map((hora) => {
    const [h, m] = hora.split(':').map(Number);
    const instante = new Date(dia);
    instante.setHours(h, m, 0, 0);

    const jaPassou = instante <= agora;
    const lotado = (indice[chaveHorario(instante)] ?? 0) >= agenda.vagasPorHorario;

    return { hora, livre: !jaPassou && !lotado };
  });
}

// O dia aparece clicável no calendário se tiver pelo menos 1 horário livre
export function diaTemVaga(dia, indice, agora = new Date()) {
  return horariosDoDia(dia, indice, agora).some((h) => h.livre);
}