import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { CabecalhoFoco } from '../../components/layout/CabecalhoFoco';
import { ImagemSegura } from '../../components/ui/ImagemSegura';
import { tutorDemo } from '../../config/demo';
import { formatarDataCurta, formatarDataHoraCurta } from '../../lib/formatarData';
import { calcularLembretePet } from '../../lib/proximoBanho';
import { usePets } from '../pets/usePets';
import { useTutor } from '../pets/useTutor';
import * as S from './LembretesPage.styles';

const rotulosBadge = {
  ideal: 'Ideal enviar hoje',
  atrasado: 'Atrasado',
  agendado: 'Agendado',
  em_dia: 'Em dia',
  sem_registro: 'Sem histórico',
};

const prioridadeStatus = {
  ideal: 0,
  atrasado: 1,
  sem_registro: 2,
  em_dia: 3,
  agendado: 4,
};

function montarTituloLembrete(pet, info) {
  if (info.status === 'agendado') {
    if (info.dias === 0) return `${pet.nome} tem banho hoje`;
    if (info.dias === 1) return `${pet.nome} tem banho amanhã`;
    return `${pet.nome} tem banho em ${info.dias} dias`;
  }
  if (info.status === 'sem_registro') {
    return `${pet.nome} ainda não tem banho registrado`;
  }
  if (info.status === 'em_dia') {
    return `${pet.nome} tomou banho há ${info.dias} dias`;
  }
  return `${pet.nome} está há ${info.dias} dias sem banho`;
}

function montarSubtituloLembrete(info, nomeTutor) {
  if (info.status === 'agendado') {
    return `Tutor(a): ${nomeTutor} • Próximo em ${formatarDataHoraCurta(info.referencia)}`;
  }
  if (info.status === 'sem_registro') {
    return `Tutor(a): ${nomeTutor} • Sugira o primeiro banho`;
  }
  return `Tutor(a): ${nomeTutor} • Último banho em ${formatarDataCurta(info.referencia)}`;
}

export function LembretesPage() {
  const navigate = useNavigate();
  const { data: pets, isLoading, isError } = usePets();
  const { data: tutor } = useTutor();
  const nomeTutor = tutor?.nome ?? tutorDemo.nome;

  const itens = useMemo(() => {
    return (pets ?? [])
      .map((pet) => ({ pet, info: calcularLembretePet(pet) }))
      .sort((a, b) => prioridadeStatus[a.info.status] - prioridadeStatus[b.info.status]);
  }, [pets]);

  return (
    <>
      <CabecalhoFoco titulo="Lembretes automáticos" voltarPara="/" fecharPara="/" />

      <S.ConteudoLembretes>
        <div>
          <S.Titulo>Lembretes de banho</S.Titulo>
          <S.Subtitulo>
            Calculados automaticamente a partir da data do último banho de cada pet.
          </S.Subtitulo>
        </div>

        {isLoading && <S.Aviso>Carregando lembretes...</S.Aviso>}
        {isError && (
          <S.Aviso>Não foi possível carregar os lembretes. Tente novamente.</S.Aviso>
        )}

        {!isLoading && !isError && itens.length === 0 && (
          <S.Aviso>Nenhum pet cadastrado para calcular lembretes.</S.Aviso>
        )}

        {!isLoading && !isError && itens.length > 0 && (
          <S.Lista>
            {itens.map(({ pet, info }) => (
              <S.Cartao key={pet.id}>
                <S.Esquerda>
                  <ImagemSegura
                    src={pet.foto}
                    alt={pet.nome}
                    ComponenteImagem={S.Foto}
                    fallback={
                      <S.FotoVazia>
                        <span className="material-symbols-outlined" aria-hidden="true">
                          pets
                        </span>
                      </S.FotoVazia>
                    }
                  />

                  <S.Info>
                    <S.LinhaTitulo>
                      <S.TituloCard>{montarTituloLembrete(pet, info)}</S.TituloCard>
                      <S.Badge $variante={info.status}>{rotulosBadge[info.status]}</S.Badge>
                    </S.LinhaTitulo>
                    <S.Detalhe>{montarSubtituloLembrete(info, nomeTutor)}</S.Detalhe>
                  </S.Info>
                </S.Esquerda>

                <S.AcoesCard>
                  {info.status === 'agendado' && (
                    <S.BotaoAgenda to="/agendamentos">Ver agenda</S.BotaoAgenda>
                  )}
                  <S.BotaoEnviar
                    type="button"
                    $destaque={info.status === 'ideal'}
                    onClick={() => navigate(`/lembretes/${pet.id}/previa`)}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      send
                    </span>
                    Simular envio
                  </S.BotaoEnviar>
                </S.AcoesCard>
              </S.Cartao>
            ))}
          </S.Lista>
        )}
      </S.ConteudoLembretes>
    </>
  );
}
