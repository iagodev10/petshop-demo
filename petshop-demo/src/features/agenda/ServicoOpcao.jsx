import { precos } from '../../config/precos';
import { siglasPorte } from '../../config/portes';
import { calcularPreco } from '../../lib/calcularPreco';
import { formatarMoeda } from '../../lib/formatarMoeda';
import * as S from './ServicoOpcao.styles';

const inteiro = { centavos: false };

export function ServicoOpcao({ servico, porte, selecionado, onAlternar }) {
  // Monta o texto "P: R$ 55 • M: R$ 70 • G: R$ 85" a partir da tabela de preços
  const tabela = Object.keys(siglasPorte)
    .map((p) => `${siglasPorte[p]}: ${formatarMoeda(precos[servico.id][p], inteiro)}`)
    .join(' • ');

  return (
    <S.Cartao $ativo={selecionado}>
      <S.Esquerda>
        <S.Caixa
          type="checkbox"
          checked={selecionado}
          onChange={() => onAlternar(servico.id)}
        />
        <div>
          <S.Nome>{servico.nomeAgenda}</S.Nome>
          <S.Descricao>{servico.descricaoAgenda}</S.Descricao>
          <S.Tabela>{tabela}</S.Tabela>
        </div>
      </S.Esquerda>

      {/* O preço grande é o do porte do pet escolhido */}
      <S.Preco>{formatarMoeda(calcularPreco(servico.id, porte), inteiro)}</S.Preco>
    </S.Cartao>
  );
}