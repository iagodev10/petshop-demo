import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { loja } from '../../config/loja';
import { rotulosPorte } from '../../config/portes';
import { servicos } from '../../config/servicos';
import { baixarEventoCalendario } from '../../lib/calendario';
import { formatarDataHoraCurta } from '../../lib/formatarData';
import { formatarMoeda } from '../../lib/formatarMoeda';
import { criarLinkWhatsapp, criarMensagemAgendamento } from '../../lib/whatsapp';
import { usePet } from '../pets/usePet';
import { useTutor } from '../pets/useTutor';
import { useAgendamentoPorId } from './useAgendamentoPorId';
import * as S from './AgendamentoConfirmadoPage.styles';

function textoPagamento(agendamento) {
  if (agendamento.usouPlano || agendamento.usouBeneficioPlano) {
    return agendamento.valorAPagar > 0
      ? `Plano + ${formatarMoeda(agendamento.valorAPagar)}`
      : 'Coberto pelo plano';
  }
  return `${formatarMoeda(agendamento.valorAPagar)} na loja`;
}

export function AgendamentoConfirmadoPage() {
  const { id } = useParams();
  const { data: agendamento, isLoading, isError } = useAgendamentoPorId(id);
  const { data: pet, isLoading: carregandoPet } = usePet(agendamento?.petId);
  const { data: tutor } = useTutor();
  const [adicionado, setAdicionado] = useState(false);

  if (isLoading || (agendamento && carregandoPet)) {
    return (
      <S.Tela>
        <S.Aviso>Carregando...</S.Aviso>
      </S.Tela>
    );
  }

  if (isError || !agendamento) {
    return (
      <S.Tela>
        <S.Cartao>
          <S.Titulo>Agendamento não encontrado</S.Titulo>
          <S.BotaoPrincipal to="/">Voltar ao início</S.BotaoPrincipal>
        </S.Cartao>
      </S.Tela>
    );
  }

  const nomesServicos = agendamento.servicos
    .map((servicoId) => servicos.find((s) => s.id === servicoId)?.nome)
    .filter(Boolean)
    .join(' + ');

  const nomePet = pet?.nome ?? 'seu pet';
  const resumoPet = pet ? `${pet.nome} (${rotulosPorte[pet.porte]})` : 'Pet não encontrado';
  const remarcado = Boolean(agendamento.remarcadoEm);
  const linkWhatsapp = criarLinkWhatsapp(
    criarMensagemAgendamento({ agendamento, pet, tutor })
  );

  function adicionarAoCalendario() {
    baixarEventoCalendario({
      id: agendamento.id,
      titulo: `${nomesServicos} — ${nomePet} (${loja.nome})`,
      descricao: `Agendamento confirmado na ${loja.nome}. Pagamento: ${textoPagamento(agendamento)}.`,
      local: loja.endereco,
      inicio: agendamento.inicio,
    });
    setAdicionado(true);
  }

  return (
    <S.Tela>
      <S.Cartao>
        <S.Selo>
          <span className="material-symbols-outlined" aria-hidden="true">
            event_available
          </span>
        </S.Selo>

        <S.Textos>
          <S.Titulo>
            {remarcado ? 'Agendamento remarcado!' : 'Agendamento confirmado!'}
          </S.Titulo>
          <S.Descricao>
            {remarcado
              ? `O novo horário de ${nomePet} foi salvo e encaminhado para o WhatsApp da ${loja.nome}.`
              : `Enviamos os detalhes para o WhatsApp da ${loja.nome}. Esperamos ${nomePet} com carinho.`}
          </S.Descricao>
        </S.Textos>

        <S.Resumo>
          <S.Linha>
            <S.Rotulo>Pet</S.Rotulo>
            <S.Valor>{resumoPet}</S.Valor>
          </S.Linha>
          <S.Linha>
            <S.Rotulo>Serviços</S.Rotulo>
            <S.Valor>{nomesServicos}</S.Valor>
          </S.Linha>
          {remarcado && agendamento.remarcadoDeInicio && (
            <S.Linha>
              <S.Rotulo>Horário anterior</S.Rotulo>
              <S.Valor>{formatarDataHoraCurta(new Date(agendamento.remarcadoDeInicio))}</S.Valor>
            </S.Linha>
          )}
          <S.Linha>
            <S.Rotulo>{remarcado ? 'Novo horário' : 'Data e hora'}</S.Rotulo>
            <S.Valor>{formatarDataHoraCurta(new Date(agendamento.inicio))}</S.Valor>
          </S.Linha>
          <S.LinhaPagamento>
            <S.Rotulo>Pagamento</S.Rotulo>
            <S.ValorPagamento>{textoPagamento(agendamento)}</S.ValorPagamento>
          </S.LinhaPagamento>
        </S.Resumo>

        <S.Acoes>
          <S.BotaoCalendario
            type="button"
            aria-pressed={adicionado}
            onClick={adicionarAoCalendario}
          >
            {adicionado ? 'Adicionado ao calendário ✓' : 'Adicionar ao calendário'}
          </S.BotaoCalendario>
          <S.BotaoPrincipal to="/">Voltar ao início</S.BotaoPrincipal>
          <S.LinksRodape>
            <S.LinkAgendamentos to="/agendamentos">Ver meus agendamentos</S.LinkAgendamentos>
            <S.LinkReenviarWhatsapp
              href={linkWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Reenviar no WhatsApp
            </S.LinkReenviarWhatsapp>
          </S.LinksRodape>
        </S.Acoes>
      </S.Cartao>
    </S.Tela>
  );
}
