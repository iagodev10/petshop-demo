import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { formatarMoeda } from '../../lib/formatarMoeda';
import { usePedido } from './PedidoContext';
import { useProduto } from './useProduto';
import * as S from './DetalheProdutoPage.styles';

export function DetalheProdutoPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: produto, isLoading, isError } = useProduto(id);
  const { totalItens, adicionar } = usePedido();
  const [quantidade, setQuantidade] = useState(1);

  function adicionarEIrAoPedido() {
    if (!produto) return;
    adicionar(produto.id, quantidade);
    navigate('/pedido');
  }

  return (
    <>
      <S.Cabecalho>
        <S.Pilula>
          <S.BotaoRedondo to="/catalogo" aria-label="Voltar ao catálogo">
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_back
            </span>
          </S.BotaoRedondo>

          <S.TituloTopo>Detalhe do produto</S.TituloTopo>

          <S.BotaoRedondo to="/pedido" aria-label={`Ver meu pedido com ${totalItens} itens`}>
            <span className="material-symbols-outlined" aria-hidden="true">
              shopping_bag
            </span>
            {totalItens > 0 && <S.Contador>{totalItens}</S.Contador>}
          </S.BotaoRedondo>
        </S.Pilula>
      </S.Cabecalho>

      <S.Conteudo>
        {isLoading && <S.Aviso>Carregando produto...</S.Aviso>}

        {(isError || (!isLoading && !produto)) && (
          <>
            <S.Aviso>Produto não encontrado.</S.Aviso>
            <S.LinkVoltar to="/catalogo">Voltar ao catálogo</S.LinkVoltar>
          </>
        )}

        {produto && (
          <S.Cartao>
            <S.CaixaFoto>
              {produto.imagem ? (
                <S.Foto src={produto.imagem} alt={produto.alt} />
              ) : (
                <S.FotoVazia>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {produto.icone ?? 'shopping_bag'}
                  </span>
                </S.FotoVazia>
              )}
            </S.CaixaFoto>

            <S.Detalhes>
              <S.Selo>
                {produto.categoriaLabel} • {produto.tamanho}
              </S.Selo>
              <S.Titulo>{produto.nome}</S.Titulo>
              <S.Preco>{formatarMoeda(produto.preco)}</S.Preco>
              <S.Descricao>{produto.descricao}</S.Descricao>

              <S.LinhaAcoes>
                <S.ControleQuantidade>
                  <S.BotaoQtd
                    type="button"
                    aria-label="Diminuir quantidade"
                    onClick={() => setQuantidade((q) => Math.max(1, q - 1))}
                  >
                    -
                  </S.BotaoQtd>
                  <S.ValorQtd>{quantidade}</S.ValorQtd>
                  <S.BotaoQtd
                    type="button"
                    aria-label="Aumentar quantidade"
                    onClick={() => setQuantidade((q) => q + 1)}
                  >
                    +
                  </S.BotaoQtd>
                </S.ControleQuantidade>

                <S.BotaoAdicionar type="button" onClick={adicionarEIrAoPedido}>
                  Adicionar ao pedido
                </S.BotaoAdicionar>
              </S.LinhaAcoes>
            </S.Detalhes>
          </S.Cartao>
        )}
      </S.Conteudo>
    </>
  );
}
