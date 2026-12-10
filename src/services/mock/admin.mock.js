import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { rotulosPorte } from '../../config/portes';
import { servicos as catalogoServicos } from '../../config/servicos';
import { calcularLembretePet } from '../../lib/proximoBanho';
import {
  atualizarStatusAgendamentoAdmin,
  lerAgendamentos,
  lerStatusDemoAdmin,
} from './agendamentos.mock';
import { agendamentosSeed } from './dados/agendamentos';
import { assinaturasSeed } from './dados/assinaturas';
import {
  agendaHojeDemo,
  clientesOutrosDemo,
  kpisBaseAdmin,
  lembreteExtraDemo,
} from './dados/admin';
import { petsSeed } from './dados/pets';
import { lerTutor } from './tutor.mock';
import { delay, lerLista } from './utils';

const CHAVE_PETS = 'petshop:pets';
const CHAVE_ASSINATURAS = 'petshop:assinaturas';

const mapaServicos = Object.fromEntries(catalogoServicos.map((s) => [s.id, s.nome]));

function capitalizar(texto) {
  if (!texto) return '';
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function formatarServicos(ids = []) {
  const nomes = ids.map((id) => mapaServicos[id] ?? id);
  return nomes.join(' + ') || 'Banho Completo';
}

function montarAgendaDaData(dataIso) {
  const hojeIso = format(new Date(), 'yyyy-MM-dd');
  const pets = lerLista(CHAVE_PETS, petsSeed);
  const mapaPets = Object.fromEntries(pets.map((p) => [p.id, p]));
  const agendamentos = lerAgendamentos();
  const statusDemo = lerStatusDemoAdmin();
  const tutor = lerTutor();

  const base =
    dataIso === hojeIso
      ? agendaHojeDemo.map((item) => ({
          ...item,
          status: statusDemo[item.id] ?? item.status,
        }))
      : [];

  const extras = agendamentos
    .filter((ag) => format(new Date(ag.inicio), 'yyyy-MM-dd') === dataIso)
    .map((ag, indice) => {
      const horario = format(new Date(ag.inicio), 'HH:mm');
      if (ag.tutorId === 'outro') {
        const cliente = clientesOutrosDemo[indice % clientesOutrosDemo.length];
        return {
          id: ag.id,
          horario,
          petNome: cliente.petNome,
          raca: cliente.raca,
          porte: cliente.porte,
          servicos: formatarServicos(ag.servicos),
          tutorNome: cliente.tutorNome,
          plano: false,
          status: ag.status,
        };
      }

      const pet = mapaPets[ag.petId];
      return {
        id: ag.id,
        horario,
        petNome: pet?.nome ?? 'Pet',
        raca: pet?.raca ?? 'SRD',
        porte: rotulosPorte[pet?.porte] ?? 'Porte Médio',
        servicos: formatarServicos(ag.servicos),
        tutorNome: tutor.nome,
        plano: !!(ag.usouPlano || ag.usouBeneficioPlano),
        status: ag.status,
      };
    });

  return [...base, ...extras].sort((a, b) => a.horario.localeCompare(b.horario));
}

export const adminMock = {
  async obterPainel() {
    await delay();
    const hojeIso = format(new Date(), 'yyyy-MM-dd');
    const agendaHoje = montarAgendaDaData(hojeIso);
    const statusDemo = lerStatusDemoAdmin();
    const tutor = lerTutor();

    const assinaturas = lerLista(CHAVE_ASSINATURAS, assinaturasSeed).filter(
      (a) => a.status === 'ativa'
    );
    const extrasAssinaturas = Math.max(0, assinaturas.length - assinaturasSeed.length);
    const valorExtraPlanos = assinaturas
      .slice(assinaturasSeed.length)
      .reduce((soma, item) => soma + (item.valorMensal || 0), 0);

    const agendamentos = lerAgendamentos();
    const concluidosSeed = agendamentosSeed.filter((a) => a.status === 'concluido').length;
    const concluidosReais = agendamentos.filter((a) => a.status === 'concluido').length;
    const concluidosDemoExtras = agendaHojeDemo.filter(
      (item) => item.status !== 'concluido' && statusDemo[item.id] === 'concluido'
    ).length;
    const banhosExtras = Math.max(0, concluidosReais - concluidosSeed) + concluidosDemoExtras;

    const pets = lerLista(CHAVE_PETS, petsSeed);
    const lembretesPets = pets
      .map((pet) => ({ pet, info: calcularLembretePet(pet) }))
      .filter(({ info }) => info.status !== 'agendado')
      .map(({ pet, info }) => ({
        id: `lem-${pet.id}`,
        petId: pet.id,
        petNome: pet.nome,
        tutorNome: tutor.nome,
        diasTexto:
          info.status === 'sem_registro'
            ? 'Sem histórico de banho'
            : `${info.dias} ${info.dias === 1 ? 'dia' : 'dias'} sem banho`,
        destaque: info.status === 'ideal' || info.status === 'atrasado',
      }));

    const mesAtual = capitalizar(format(new Date(), "MMMM 'de' yyyy", { locale: ptBR }));
    const ativosHoje = agendaHoje.filter((item) => item.status !== 'cancelado');

    return {
      referenciaMes: mesAtual,
      kpis: {
        receitaPlanos: kpisBaseAdmin.receitaPlanos + valorExtraPlanos,
        variacaoReceita: kpisBaseAdmin.variacaoReceita,
        assinantesAtivos: kpisBaseAdmin.assinantesAtivos + extrasAssinaturas,
        retencao: kpisBaseAdmin.retencao,
        banhosMes: kpisBaseAdmin.banhosMes + banhosExtras,
        agendadosHoje: ativosHoje.length,
      },
      horariosHoje: ativosHoje
        .filter((item) => item.status !== 'concluido')
        .slice(0, 4),
      lembretesHoje: [...lembretesPets, lembreteExtraDemo].slice(0, 3),
    };
  },

  async listarAgendaDia(dataIso) {
    await delay();
    return montarAgendaDaData(dataIso);
  },

  async atualizarStatusAtendimento(id, status) {
    await delay(200);
    return atualizarStatusAgendamentoAdmin(id, status);
  },
};
