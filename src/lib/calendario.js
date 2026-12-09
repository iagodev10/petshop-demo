import { addHours, format } from 'date-fns';

// Formata uma data no padrão UTC exigido pelo formato .ics (YYYYMMDDTHHmmssZ)
function formatarUtcIcs(data) {
  const iso = data.toISOString();
  return iso.replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

// Escapa caracteres especiais de texto no padrão iCalendar
function escaparTextoIcs(texto) {
  return String(texto ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

// Gera um arquivo .ics e dispara o download no navegador sem abrir nova aba
export function baixarEventoCalendario({ id, titulo, descricao, local, inicio, duracaoHoras = 1 }) {
  const dataInicio = new Date(inicio);
  const dataFim = addHours(dataInicio, duracaoHoras);

  const linhas = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Petshop Demo//Agendamento//PT-BR',
    'BEGIN:VEVENT',
    `UID:${id}@petshop-demo`,
    `DTSTAMP:${formatarUtcIcs(new Date())}`,
    `DTSTART:${formatarUtcIcs(dataInicio)}`,
    `DTEND:${formatarUtcIcs(dataFim)}`,
    `SUMMARY:${escaparTextoIcs(titulo)}`,
    `DESCRIPTION:${escaparTextoIcs(descricao)}`,
    `LOCATION:${escaparTextoIcs(local)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([linhas.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `agendamento-${format(dataInicio, 'yyyy-MM-dd-HHmm')}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
