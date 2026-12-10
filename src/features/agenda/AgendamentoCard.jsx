import { ImagemSegura } from '../../components/ui/ImagemSegura';
import { servicos } from '../../config/servicos';
import { formatarDataCurta, formatarDataDiaHora } from '../../lib/formatarData';
import { formatarMoeda } from '../../lib/formatarMoeda';
import {
  criarLinkWhatsapp,
  criarMensagemAgendamento,
  criarMensagemCancelamento,
} from '../../lib/whatsapp';
import * as S from './AgendamentoCard.styles';

const rotulosStatus = {
  confirmado: 'Confirmado',
  em_atendimento: 'Em atendimento',
  concluido: 'Concluído',
  cancelado: 'Cancelado',
};

function textoPagamento(agendamento) {
  if (agendamento.usouPlano || agendamento.usouBeneficioPlano) {
    return agendamento.valorAPagar > 0
      ? `Plano Mensal + ${formatarMoeda(agendamento.valorAPagar)}`
      : 'Plano Mensal';
  }
  return formatarMoeda(agendamento.valorAPagar);
}

export function AgendamentoCard({
  agendamento,
  pet,
  tutor,
  historico = false,
  onRemarcar,
  onCancelar,
}) {
  const nomePet = pet?.nome ?? 'Pet';
  const nomesServicos = agendamento.servicos
    .map((id) => servicos.find((s) => s.id === id)?.nome)
    .filter(Boolean)
    .join(' + ');

  const titulo = `${nomePet} — ${nomesServicos}`;
  const data = new Date(agendamento.inicio);
  const pagamento = textoPagamento(agendamento);

  const avatar = (
    <ImagemSegura
      src={pet?.foto}
      alt={nomePet}
      ComponenteImagem={S.Foto}
      $compacta={historico}
      fallback={
        <S.FotoVazia $compacta={historico}>
          <span className="material-symbols-outlined" aria-hidden="true">
            pets
          </span>
        </S.FotoVazia>
      }
    />
  );

  if (historico) {
    const status = agendamento.status === 'cancelado' ? 'cancelado' : 'concluido';
    const mostrarWhatsappCancelamento =
      status === 'cancelado' && Boolean(agendamento.canceladoEm);
    const foraJanelaGratis = agendamento.canceladoEm
      ? new Date(agendamento.inicio).getTime() - new Date(agendamento.canceladoEm).getTime() <
        4 * 60 * 60 * 1000
      : false;
    const linkCancelamento = mostrarWhatsappCancelamento
      ? criarLinkWhatsapp(
          criarMensagemCancelamento({
            agendamento,
            pet,
            tutor,
            foraJanelaGratis,
          })
        )
      : null;

    return (
      <S.CartaoHistorico>
        <S.Esquerda>
          {avatar}
          <S.Info>
            <S.Titulo $compacto>{titulo}</S.Titulo>
            <S.Subtitulo $compacto>
              {formatarDataCurta(data)} • {pagamento}
            </S.Subtitulo>
          </S.Info>
        </S.Esquerda>

        <S.LadoDireitoHistorico>
          {mostrarWhatsappCancelamento && (
            <S.BotaoWhatsapp
              href={linkCancelamento}
              target="_blank"
              rel="noreferrer"
              aria-label={`Avisar cancelamento de ${nomePet} no WhatsApp`}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                chat
              </span>
              WhatsApp
            </S.BotaoWhatsapp>
          )}
          <S.Selo $variante={status}>{rotulosStatus[status]}</S.Selo>
        </S.LadoDireitoHistorico>
      </S.CartaoHistorico>
    );
  }

  const emAtendimento = agendamento.status === 'em_atendimento';
  const linkWhatsapp = criarLinkWhatsapp(
    criarMensagemAgendamento({ agendamento, pet, tutor })
  );

  return (
    <S.Cartao>
      <S.Topo>
        <S.Esquerda>
          {avatar}
          <S.Info>
            <S.Titulo>{titulo}</S.Titulo>
            <S.Subtitulo>{formatarDataDiaHora(data)}</S.Subtitulo>
          </S.Info>
        </S.Esquerda>

        <S.Selo $variante={emAtendimento ? 'em_atendimento' : 'confirmado'}>
          {emAtendimento ? rotulosStatus.em_atendimento : rotulosStatus.confirmado}
        </S.Selo>
      </S.Topo>

      <S.Rodape>
        <S.Pagamento>{pagamento}</S.Pagamento>

        {!emAtendimento && (
          <S.Acoes>
            <S.BotaoWhatsapp
              href={linkWhatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label={`Enviar detalhes do agendamento de ${nomePet} no WhatsApp`}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                chat
              </span>
              WhatsApp
            </S.BotaoWhatsapp>
            <S.BotaoRemarcar type="button" onClick={() => onRemarcar(agendamento)}>
              Remarcar
            </S.BotaoRemarcar>
            <S.BotaoCancelar type="button" onClick={() => onCancelar(agendamento)}>
              Cancelar
            </S.BotaoCancelar>
          </S.Acoes>
        )}
      </S.Rodape>
    </S.Cartao>
  );
}
