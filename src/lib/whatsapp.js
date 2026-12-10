import { loja } from '../config/loja';
import { rotulosPorte } from '../config/portes';
import { servicos } from '../config/servicos';
import { formatarDataHora } from './formatarData';
import { formatarMoeda } from './formatarMoeda';

export function criarLinkWhatsapp(mensagem) {
  return `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

function obterNomesServicos(idsServicos = []) {
  const nomes = idsServicos
    .map((id) => servicos.find((s) => s.id === id)?.nome)
    .filter(Boolean);
  return nomes.length > 0 ? nomes.join(' + ') : 'Atendimento pet';
}

function formatarDescricaoPet(pet) {
  if (!pet) return 'Pet não informado';
  const detalhes = [pet.raca, rotulosPorte[pet.porte]].filter(Boolean).join(' • ');
  return detalhes ? `${pet.nome} (${detalhes})` : pet.nome;
}

export function formatarPagamentoAgendamento(agendamento) {
  if (!agendamento) return '';
  if (agendamento.usouPlano || agendamento.usouBeneficioPlano) {
    return agendamento.valorAPagar > 0
      ? `Plano mensal + ${formatarMoeda(agendamento.valorAPagar)} na loja`
      : 'Coberto pelo plano mensal';
  }
  return `${formatarMoeda(agendamento.valorAPagar)} na loja`;
}

export function criarMensagemAgendamento({ agendamento, pet, tutor }) {
  if (!agendamento) return `Olá, ${loja.nome}! Gostaria de confirmar meu agendamento.`;

  const remarcado = Boolean(agendamento.remarcadoEm);
  const nomesServicos = obterNomesServicos(agendamento.servicos);
  const dataNova = formatarDataHora(new Date(agendamento.inicio));
  const dataAnterior = agendamento.remarcadoDeInicio
    ? formatarDataHora(new Date(agendamento.remarcadoDeInicio))
    : null;

  return [
    remarcado
      ? `Olá, ${loja.nome}! Acabei de remarcar meu agendamento:`
      : `Olá, ${loja.nome}! Acabei de fazer um agendamento:`,
    tutor?.nome
      ? `Tutor(a): ${tutor.nome}${tutor.telefone ? ` (${tutor.telefone})` : ''}`
      : null,
    `Pet: ${formatarDescricaoPet(pet)}`,
    `Serviços: ${nomesServicos}`,
    remarcado && dataAnterior ? `Horário anterior: ${dataAnterior}` : null,
    `${remarcado ? 'Novo horário' : 'Data e horário'}: ${dataNova}`,
    `Pagamento: ${formatarPagamentoAgendamento(agendamento)}`,
    'Aguardo a confirmação da equipe!',
  ]
    .filter(Boolean)
    .join('\n');
}

export function criarMensagemCancelamento({ agendamento, pet, tutor, foraJanelaGratis = false }) {
  if (!agendamento) return `Olá, ${loja.nome}! Gostaria de informar um cancelamento.`;

  const nomesServicos = obterNomesServicos(agendamento.servicos);
  const dataCancelada = formatarDataHora(new Date(agendamento.inicio));
  const teveCreditoDevolvido = Boolean(
    agendamento.usouPlano || agendamento.usouHidratacaoPlano
  );

  return [
    `Olá, ${loja.nome}! Gostaria de informar o cancelamento do meu agendamento:`,
    tutor?.nome
      ? `Tutor(a): ${tutor.nome}${tutor.telefone ? ` (${tutor.telefone})` : ''}`
      : null,
    `Pet: ${formatarDescricaoPet(pet)}`,
    `Serviços: ${nomesServicos}`,
    `Horário cancelado: ${dataCancelada}`,
    foraJanelaGratis
      ? 'Observação: cancelamento com menos de 4h de antecedência (ciente da política de no-show).'
      : 'Prazo: cancelamento gratuito (mais de 4h de antecedência).',
    teveCreditoDevolvido ? 'Créditos do plano devolvidos automaticamente.' : null,
  ]
    .filter(Boolean)
    .join('\n');
}
