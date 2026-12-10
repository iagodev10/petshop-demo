import { planos } from '../../config/planos';
import { formatarMoeda } from '../../lib/formatarMoeda';
import * as S from './PlanosResumo.styles';

const maiorEconomia = Math.max(...planos.map((p) => p.economia ?? 0));

export function PlanosResumo() {
  return (
    <S.Secao>
      <S.Conteudo>
        <S.LinhaEtiqueta>
          <S.Etiqueta>02 — Planos mensais</S.Etiqueta>
          <S.Selo>
            Economize até {formatarMoeda(maiorEconomia, { centavos: false })}/mês
          </S.Selo>
        </S.LinhaEtiqueta>

        <S.Titulo>Seu pet sempre cheiroso, sem sustos no orçamento.</S.Titulo>

        <S.Descricao>
          Escolha entre 2, 4 ou 6 banhos mensais, agende com um toque usando seu saldo e
          receba lembretes automáticos no WhatsApp.
        </S.Descricao>
      </S.Conteudo>

      <S.Botao to="/planos">
        <span>Conhecer planos</span>
        <S.CirculoSeta>
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_forward
          </span>
        </S.CirculoSeta>
      </S.Botao>
    </S.Secao>
  );
}