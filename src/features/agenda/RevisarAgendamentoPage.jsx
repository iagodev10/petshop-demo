import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { parse } from 'date-fns';
import { CabecalhoFoco } from '../../components/layout/CabecalhoFoco';
import { Conteudo } from '../../components/layout/LayoutFoco.styles';
import { ProgressoPassos } from '../../components/ui/ProgressoPassos';
import { rotulosPorte, siglasPorte } from '../../config/portes';
import { servicos } from '../../config/servicos';
import { calcularPreco, calcularTotal } from '../../lib/calcularPreco';
import { formatarDataHora } from '../../lib/formatarData';
import { formatarMoeda } from '../../lib/formatarMoeda';
import { usePet } from '../pets/usePet';
import { useAgendamento } from './AgendamentoContext';
import { useAssinatura } from './useAssinatura';
import { useCriarAgendamento } from './useCriarAgendamento';
import * as S from './RevisarAgendamentoPage.styles';

export function RevisarAgendamentoPage() {
  const navigate = useNavigate();
  const { rascunho, limpar } = useAgendamento();
  const { data: pet, isError } = usePet(rascunho.petId);
  const { data: assinatura } = useAssinatura(rascunho.petId);
  const criar = useCriarAgendamento();
  const [usarPlano, setUsarPlano] = useState(true);
  const [concluido, setConcluido] = useState(false);

  // Após confirmar, evita que limpar() acione os redirecionamentos abaixo antes de sair da página
  if (concluido || criar.isSuccess) return null;

  // Falta alguma escolha dos passos anteriores: volta ao passo que falta
  if (!rascunho.petId || isError) return <Navigate to="/agenda" replace />;
  if (rascunho.servicos.length === 0) return <Navigate to="/agenda/servicos" replace />;
  if (!rascunho.data || !rascunho.hora) return <Navigate to="/agenda/horario" replace />;

  // Junta "2026-12-08" e "11:30" em uma data só
  const inicio = parse(`${rascunho.data} ${rascunho.hora}`, 'yyyy-MM-dd HH:mm', new Date());

  const linhas = rascunho.servicos
    .map((id) => servicos.find((s) => s.id === id))
    .filter(Boolean);

  const total = pet ? calcularTotal(rascunho.servicos, pet.porte) : 0;

  // O plano cobre 1 banho: só aparece se o pet tem saldo e o banho está nos serviços
  const planoDisponivel =
    !!assinatura && assinatura.banhosRestantes > 0 && rascunho.servicos.includes('banho');
  const abatimento = pet ? calcularPreco('banho', pet.porte) : 0;
  const aplicarPlano = planoDisponivel && usarPlano;
  const valorAPagar = total - (aplicarPlano ? abatimento : 0);

  function confirmar() {
    criar.mutate(
      {
        petId: pet.id,
        servicos: rascunho.servicos,
        inicio: inicio.toISOString(),
        total,
        usouPlano: aplicarPlano,
        valorAPagar,
      },
      {
        onSuccess: (novo) => {
          setConcluido(true);
          limpar();
          navigate(`/agenda/confirmado/${novo.id}`, { replace: true });
        },
      }
    );
  }

  const mensagemErro =
    criar.error?.message === 'Horário indisponível'
      ? 'Esse horário acabou de ser ocupado. Volte e escolha outro.'
      : 'Não foi possível confirmar. Tente novamente.';

  return (
    <>
      <CabecalhoFoco titulo="Agendar • Passo 4 de 4" voltarPara="/agenda/horario" fecharPara="/" />

      <Conteudo>
        <S.Coluna>
          <ProgressoPassos atual={4} />

          <div>
            <S.Titulo>Revise e confirme</S.Titulo>
            <S.Subtitulo>Confira todos os detalhes antes de finalizar.</S.Subtitulo>
          </div>

          {!pet && <S.Aviso>Carregando...</S.Aviso>}

          {pet && (
            <>
              <S.Cartao>
                <S.PetLinha>
                  {pet.foto ? (
                    <S.Foto src={pet.foto} alt={pet.nome} />
                  ) : (
                    <S.FotoVazia>
                      <span className="material-symbols-outlined" aria-hidden="true">
                        pets
                      </span>
                    </S.FotoVazia>
                  )}
                  <div>
                    <S.NomePet>{pet.nome}</S.NomePet>
                    <S.RacaPet>
                      {pet.raca} • {rotulosPorte[pet.porte]}
                    </S.RacaPet>
                  </div>
                </S.PetLinha>

                <S.Linha>
                  <S.Rotulo>Data e horário</S.Rotulo>
                  <S.Valor>{formatarDataHora(inicio)}</S.Valor>
                </S.Linha>

                <S.ListaServicos>
                  {linhas.map((servico) => (
                    <S.Linha key={servico.id}>
                      <span>
                        {servico.nomeAgenda} (Porte {siglasPorte[pet.porte]})
                      </span>
                      <S.Preco>{formatarMoeda(calcularPreco(servico.id, pet.porte))}</S.Preco>
                    </S.Linha>
                  ))}
                </S.ListaServicos>

                {planoDisponivel && (
                  <S.Plano>
                    <S.PlanoEsquerda>
                      <S.Medalha>
                        <span className="material-symbols-outlined" aria-hidden="true">
                          workspace_premium
                        </span>
                      </S.Medalha>
                      <div>
                        <S.PlanoTitulo>Usar saldo do {assinatura.plano}</S.PlanoTitulo>
                        <S.PlanoTexto>
                          Você tem {assinatura.banhosRestantes}{' '}
                          {assinatura.banhosRestantes === 1 ? 'banho restante' : 'banhos restantes'}{' '}
                          neste mês (abate {formatarMoeda(abatimento)})
                        </S.PlanoTexto>
                      </div>
                    </S.PlanoEsquerda>
                    <S.Caixa
                      type="checkbox"
                      checked={usarPlano}
                      onChange={(e) => setUsarPlano(e.target.checked)}
                    />
                  </S.Plano>
                )}

                <S.TotalLinha>
                  <S.TotalRotulo>Total a pagar na loja</S.TotalRotulo>
                  <S.TotalValor>{formatarMoeda(valorAPagar)}</S.TotalValor>
                </S.TotalLinha>
              </S.Cartao>

              {criar.isError && <S.Erro role="alert">{mensagemErro}</S.Erro>}

              <S.BotaoConfirmar type="button" disabled={criar.isPending} onClick={confirmar}>
                {criar.isPending ? 'Confirmando...' : 'Confirmar agendamento'}
              </S.BotaoConfirmar>
            </>
          )}
        </S.Coluna>
      </Conteudo>
    </>
  );
}