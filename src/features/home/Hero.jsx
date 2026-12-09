import { useMemo } from 'react';
import { loja } from '../../config/loja';
import { calcularLembretePet } from '../../lib/proximoBanho';
import { useAgendamento } from '../agenda/AgendamentoContext';
import { usePets } from '../pets/usePets';
import * as S from './Hero.styles';

const IMAGEM_HERO = '/image/hero.jpg';

const prioridadeStatus = {
  atrasado: 0,
  ideal: 1,
  sem_registro: 2,
  agendado: 3,
  em_dia: 4,
};

function resumoEtiquetaLembrete(pets) {
  if (!pets) {
    return { texto: 'Carregando lembretes...', destino: '/lembretes', icone: 'notifications' };
  }

  if (pets.length === 0) {
    return { texto: 'Cadastre seu primeiro pet', destino: '/pets/novo', icone: 'pets' };
  }

  const ordenados = pets
    .map((pet) => ({ pet, info: calcularLembretePet(pet) }))
    .sort((a, b) => {
      const difPrioridade = prioridadeStatus[a.info.status] - prioridadeStatus[b.info.status];
      if (difPrioridade !== 0) return difPrioridade;
      if (a.info.status === 'agendado') return (a.info.dias ?? 0) - (b.info.dias ?? 0);
      return (b.info.dias ?? 0) - (a.info.dias ?? 0);
    });

  const principal = ordenados[0];
  const { pet, info } = principal;

  if (info.status === 'atrasado' || info.status === 'ideal') {
    const unidade = info.dias === 1 ? 'dia' : 'dias';
    return {
      texto: `${pet.nome}: ${info.dias} ${unidade} sem banho`,
      destino: '/lembretes',
      icone: 'notifications',
    };
  }

  if (info.status === 'sem_registro') {
    return {
      texto: `${pet.nome}: sem registro de banho`,
      destino: '/lembretes',
      icone: 'notifications',
    };
  }

  if (info.status === 'agendado') {
    let quando = `em ${info.dias} dias`;
    if (info.dias === 0) quando = 'hoje';
    else if (info.dias === 1) quando = 'amanhã';
    return {
      texto: `${pet.nome}: banho ${quando}`,
      destino: '/agendamentos',
      icone: 'event_available',
    };
  }

  return {
    texto: 'Todos os pets em dia',
    destino: '/lembretes',
    icone: 'verified',
  };
}

export function Hero() {
  const { data: pets } = usePets();
  const { limpar } = useAgendamento();
  const etiqueta = useMemo(() => resumoEtiquetaLembrete(pets), [pets]);

  return (
    <S.Secao>
      <S.Foto
        src={IMAGEM_HERO}
        alt="Golden Retriever feliz recém-saído do banho"
        // Se a foto não existir, esconde a imagem quebrada e fica só o fundo verde
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
      <S.Degrade aria-hidden="true" />

      <S.Topo>
        <S.Etiquetas>
          <S.EtiquetaLocal>
            <span className="material-symbols-outlined" aria-hidden="true">
              verified
            </span>
            {loja.localizacao}
          </S.EtiquetaLocal>

          <S.EtiquetaLembrete to={etiqueta.destino}>
            <span className="material-symbols-outlined" aria-hidden="true">
              {etiqueta.icone}
            </span>
            {etiqueta.texto}
          </S.EtiquetaLembrete>
        </S.Etiquetas>

        <S.Titulo>{loja.nome}</S.Titulo>
      </S.Topo>

      <S.Base>
        <S.Textos>
          <S.Chamada>Cuidado que seu pet ama.</S.Chamada>
          <S.Descricao>
            Banho e tosa sem estresse, preço automático por porte e planos mensais com
            economia real.
          </S.Descricao>
        </S.Textos>

        <S.Botoes>
          <S.BotaoPrincipal to="/agenda" onClick={limpar}>
            <span>Agendar banho</span>
            <S.CirculoSeta>
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_forward
              </span>
            </S.CirculoSeta>
          </S.BotaoPrincipal>

          <S.BotaoSecundario to="/planos">Ver planos</S.BotaoSecundario>
        </S.Botoes>
      </S.Base>
    </S.Secao>
  );
}