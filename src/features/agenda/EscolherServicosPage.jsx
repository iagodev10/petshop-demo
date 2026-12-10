import { Navigate, useNavigate } from 'react-router-dom';
import { CabecalhoFoco } from '../../components/layout/CabecalhoFoco';
import { Conteudo } from '../../components/layout/LayoutFoco.styles';
import { ProgressoPassos } from '../../components/ui/ProgressoPassos';
import { rotulosPorte } from '../../config/portes';
import { servicos } from '../../config/servicos';
import { calcularTotal } from '../../lib/calcularPreco';
import { formatarMoeda } from '../../lib/formatarMoeda';
import { usePet } from '../pets/usePet';
import { useAgendamento } from './AgendamentoContext';
import { ServicoOpcao } from './ServicoOpcao';
import * as S from './EscolherServicosPage.styles';

export function EscolherServicosPage() {
  const navigate = useNavigate();
  const { rascunho, atualizar } = useAgendamento();
  const { data: pet, isLoading, isError } = usePet(rascunho.petId);

  // Sem pet escolhido (ou pet que não existe mais), volta para o Passo 1
  if (!rascunho.petId || isError) return <Navigate to="/agenda" replace />;

  // Marca ou desmarca um serviço na lista do rascunho
  function alternar(id) {
    const marcados = rascunho.servicos.includes(id)
      ? rascunho.servicos.filter((s) => s !== id)
      : [...rascunho.servicos, id];
    atualizar({ servicos: marcados });
  }

  const quantidade = rascunho.servicos.length;
  const total = pet ? calcularTotal(rascunho.servicos, pet.porte) : 0;

  return (
    <>
      <CabecalhoFoco titulo="Agendar • Passo 2 de 4" voltarPara="/agenda" fecharPara="/" />

      <Conteudo>
        <S.Coluna>
          <ProgressoPassos atual={2} />

          {isLoading && <S.Aviso>Carregando...</S.Aviso>}

          {pet && (
            <>
              <div>
                <S.Titulo>Escolha os serviços</S.Titulo>
                <S.Subtitulo>
                  Preços exibidos para{' '}
                  <strong>
                    {pet.nome} ({rotulosPorte[pet.porte]})
                  </strong>
                  .
                </S.Subtitulo>
              </div>

              <S.Lista>
                {servicos.map((servico) => (
                  <ServicoOpcao
                    key={servico.id}
                    servico={servico}
                    porte={pet.porte}
                    selecionado={rascunho.servicos.includes(servico.id)}
                    onAlternar={alternar}
                  />
                ))}
              </S.Lista>

              <S.BarraFixa>
                <S.Resumo>
                  <div>
                    <S.Contagem>
                      {quantidade} {quantidade === 1 ? 'serviço selecionado' : 'serviços selecionados'}{' '}
                      • {rotulosPorte[pet.porte]}
                    </S.Contagem>
                    <S.Total>Total: {formatarMoeda(total)}</S.Total>
                  </div>

                  <S.BotaoContinuar
                    type="button"
                    disabled={quantidade === 0}
                    onClick={() => navigate('/agenda/horario')}
                  >
                    Escolher data e hora
                    <span className="material-symbols-outlined" aria-hidden="true">
                      arrow_forward
                    </span>
                  </S.BotaoContinuar>
                </S.Resumo>
              </S.BarraFixa>
            </>
          )}
        </S.Coluna>
      </Conteudo>
    </>
  );
}