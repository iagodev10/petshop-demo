// Regras de funcionamento da agenda. Para adaptar a um cliente real, edite só aqui.
export const agenda = {
  // Dias em que a loja atende (0 = domingo, 1 = segunda ... 6 = sábado): seg a sáb
  diasAbertos: [1, 2, 3, 4, 5, 6],

  // Horários de início de atendimento, em cada dia aberto
  horarios: ['09:00', '10:00', '11:30', '13:30', '14:30', '16:00', '17:30', '18:30'],

  // Quantos agendamentos cabem no mesmo horário
  vagasPorHorario: 1,

  // Até quantos meses à frente a pessoa pode agendar
  mesesAFrente: 3,
};