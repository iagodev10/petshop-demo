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
      <S.CaixaOculta
        type="checkbox"
        checked={selecionado}
        onChange={() => onAlternar(servico.id)}
      />

      <S.Esquerda>
        <S.IconeServico $ativo={selecionado}>
          <span className="material-symbols-outlined" aria-hidden="true">
            {servico.icone ?? 'pets'}
          </span>
        </S.IconeServico>

        <S.Textos>
          <S.Nome>{servico.nomeAgenda}</S.Nome>
          <S.Descricao>{servico.descricaoAgenda}</S.Descricao>
          <S.Tabela>{tabela}</S.Tabela>
        </S.Textos>
      </S.Esquerda>

      <S.Direita>
        {/* O preço grande é o do porte do pet escolhido */}
        <S.Preco>{formatarMoeda(calcularPreco(servico.id, porte), inteiro)}</S.Preco>
        <S.Marca $ativo={selecionado}>
          <span className="material-symbols-outlined" aria-hidden="true">
            {selecionado ? 'check_box' : 'check_box_outline_blank'}
          </span>
        </S.Marca>
      </S.Direita>
    </S.Cartao>
  );
}