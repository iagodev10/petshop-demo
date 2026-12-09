import { planos } from '../../config/planos';
import { formatarMoeda } from '../../lib/formatarMoeda';
import { usePets } from '../pets/usePets';
import { useAssinaturasAtivas } from './useAssinaturasAtivas';
import * as S from './PlanosPage.styles';

export function PlanosPage() {
  const { data: assinaturas } = useAssinaturasAtivas();
  const { data: pets } = usePets();

  const assinaturaAtiva = assinaturas?.[0] ?? null;
  const petDaAssinatura = assinaturaAtiva
    ? pets?.find((p) => p.id === assinaturaAtiva.petId)
    : null;

  const destinoAssinatura = assinaturaAtiva
    ? `/assinatura/${assinaturaAtiva.id}`
    : '/assinatura';

  return (
    <S.Pagina>
      <S.Cabecalho>
        <S.Etiqueta>Clube petshop</S.Etiqueta>
        <S.Titulo>Planos mensais de banho</S.Titulo>
        <S.Subtitulo>
          Mantenha seu pet sempre limpo e economize até 25% em relação ao banho avulso.
        </S.Subtitulo>
      </S.Cabecalho>

      <S.GradePlanos>
        {planos.map((plano) => (
          <S.CartaoPlano key={plano.id} $destaque={plano.destaque}>
            <S.CorpoPlano>
              <S.TopoPlano>
                {plano.selo ? (
                  <S.SeloEscolha>{plano.selo}</S.SeloEscolha>
                ) : (
                  <S.NomePlano>{plano.nome}</S.NomePlano>
                )}
                <S.SeloEconomia $destaque={plano.destaque}>
                  Você economiza {formatarMoeda(plano.economia, { centavos: false })}
                </S.SeloEconomia>
              </S.TopoPlano>

              {plano.selo && <S.NomePlano $destaque={plano.destaque}>{plano.nome}</S.NomePlano>}

              <div>
                <S.PrecoAvulso $destaque={plano.destaque}>
                  Avulso: {formatarMoeda(plano.precoAvulso, { centavos: false })}/mês
                </S.PrecoAvulso>
                <S.PrecoPrincipal $destaque={plano.destaque}>
                  {formatarMoeda(plano.preco, { centavos: false })}
                  <S.UnidadeMes $destaque={plano.destaque}>/mês</S.UnidadeMes>
                </S.PrecoPrincipal>
              </div>

              <S.Beneficios>
                {plano.beneficios.map((item) => (
                  <S.Beneficio key={item} $destaque={plano.destaque}>
                    <span className="material-symbols-outlined" aria-hidden="true">
                      check_circle
                    </span>
                    <span>{item}</span>
                  </S.Beneficio>
                ))}
              </S.Beneficios>
            </S.CorpoPlano>

            <S.BotaoAssinar
              to={`/planos/assinar?plano=${plano.id}`}
              $destaque={plano.destaque}
            >
              {plano.textoBotao}
            </S.BotaoAssinar>
          </S.CartaoPlano>
        ))}
      </S.GradePlanos>

      <S.SecaoFaq>
        <S.TituloFaq>Perguntas frequentes</S.TituloFaq>

        <S.GradeFaq>
          <S.CartaoFaq>
            <S.Pergunta>Posso cancelar quando quiser?</S.Pergunta>
            <S.Resposta>
              Sim! Sem fidelidade ou multa. Você pode pausar ou cancelar direto pelo aplicativo.
            </S.Resposta>
          </S.CartaoFaq>

          <S.CartaoFaq>
            <S.Pergunta>E se sobrar banho no mês?</S.Pergunta>
            <S.Resposta>
              Até 1 banho não utilizado acumula automaticamente para o mês seguinte.
            </S.Resposta>
          </S.CartaoFaq>

          <S.CartaoFaq>
            <S.Pergunta>Já tem um plano ativo?</S.Pergunta>
            <S.Resposta>
              {petDaAssinatura ? (
                <>
                  Acompanhe o saldo de {petDaAssinatura.nome} na{' '}
                  <S.LinkAssinatura to={destinoAssinatura}>Assinatura ativa</S.LinkAssinatura>.
                </>
              ) : (
                <>
                  Consulte seus planos e saldos na{' '}
                  <S.LinkAssinatura to={destinoAssinatura}>Assinatura ativa</S.LinkAssinatura>.
                </>
              )}
            </S.Resposta>
          </S.CartaoFaq>
        </S.GradeFaq>
      </S.SecaoFaq>
    </S.Pagina>
  );
}
