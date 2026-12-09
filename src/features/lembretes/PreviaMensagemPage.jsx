import { useParams } from 'react-router-dom';
import { CabecalhoFoco } from '../../components/layout/CabecalhoFoco';
import { tutorDemo } from '../../config/demo';
import { loja } from '../../config/loja';
import { formatarDataHoraCurta } from '../../lib/formatarData';
import { calcularLembretePet } from '../../lib/proximoBanho';
import { useAssinatura } from '../agenda/useAssinatura';
import { usePet } from '../pets/usePet';
import { useTutor } from '../pets/useTutor';
import * as S from './PreviaMensagemPage.styles';

export function PreviaMensagemPage() {
  const { petId } = useParams();
  const { data: pet, isLoading, isError } = usePet(petId);
  const { data: assinatura } = useAssinatura(petId);
  const { data: tutor } = useTutor();

  if (isLoading) {
    return (
      <>
        <CabecalhoFoco titulo="Prévia no WhatsApp" voltarPara="/lembretes" fecharPara="/" />
        <S.ConteudoPrevia>
          <S.Aviso>Carregando prévia...</S.Aviso>
        </S.ConteudoPrevia>
      </>
    );
  }

  if (isError || !pet) {
    return (
      <>
        <CabecalhoFoco titulo="Prévia no WhatsApp" voltarPara="/lembretes" fecharPara="/" />
        <S.ConteudoPrevia>
          <S.Aviso>Pet não encontrado.</S.Aviso>
          <S.LinkVoltar to="/lembretes">Voltar para a lista de lembretes</S.LinkVoltar>
        </S.ConteudoPrevia>
      </>
    );
  }

  const info = calcularLembretePet(pet);
  const primeiroNome = (tutor?.nome ?? tutorDemo.nome).split(' ')[0];
  const bairro = loja.localizacao.split('•')[0].trim();
  const temPlano = !!assinatura && assinatura.banhosRestantes > 0;

  return (
    <>
      <CabecalhoFoco titulo="Prévia no WhatsApp" voltarPara="/lembretes" fecharPara="/" />

      <S.ConteudoPrevia>
        <S.CartaoWhatsapp>
          <S.TopoChat>
            <S.AvatarLoja>
              <span className="material-symbols-outlined" aria-hidden="true">
                pets
              </span>
            </S.AvatarLoja>
            <div>
              <S.NomeLoja>
                <span>
                  {loja.nome} {bairro}
                </span>
                <span className="material-symbols-outlined" aria-hidden="true">
                  verified
                </span>
              </S.NomeLoja>
              <S.StatusLoja>Conta comercial • online</S.StatusLoja>
            </div>
          </S.TopoChat>

          <S.CorpoChat>
            <S.EtiquetaDia>Hoje • 09:15</S.EtiquetaDia>

            <S.Balao>
              <S.TextoMensagem>
                Oi, {primeiroNome}!{' '}
                {info.status === 'agendado' ? (
                  <>
                    Lembrando que o banho de <strong>{pet.nome}</strong> está marcado para{' '}
                    <strong>{formatarDataHoraCurta(info.referencia)}</strong>. Precisa confirmar
                    ou ajustar o horário?
                  </>
                ) : info.dias !== null ? (
                  <>
                    Está na hora do banho de <strong>{pet.nome}</strong> (completou {info.dias}{' '}
                    {info.dias === 1 ? 'dia' : 'dias'} desde o último cuidado).{' '}
                    {temPlano
                      ? 'Quer agendar um horário esta semana usando seu plano?'
                      : 'Quer reservar um horário especial esta semana?'}
                  </>
                ) : (
                  <>
                    Ainda não registramos o primeiro banho de <strong>{pet.nome}</strong> por aqui.{' '}
                    {temPlano
                      ? 'Quer agendar um horário esta semana usando seu plano?'
                      : 'Quer reservar um horário especial esta semana?'}
                  </>
                )}
              </S.TextoMensagem>

              <S.RodapeMensagem>
                <span>09:15</span>
                <span className="material-symbols-outlined" aria-hidden="true">
                  done_all
                </span>
              </S.RodapeMensagem>

              <S.AreaBotaoBalao>
                <S.BotaoAgendar to={`/agenda?pet=${pet.id}`}>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    calendar_month
                  </span>
                  Agendar agora
                </S.BotaoAgendar>
              </S.AreaBotaoBalao>
            </S.Balao>
          </S.CorpoChat>
        </S.CartaoWhatsapp>

        <S.LinkVoltar to="/lembretes">Voltar para a lista de lembretes</S.LinkVoltar>
      </S.ConteudoPrevia>
    </>
  );
}
