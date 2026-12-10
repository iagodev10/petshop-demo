import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CabecalhoFoco } from '../../components/layout/CabecalhoFoco';
import { Conteudo } from '../../components/layout/LayoutFoco.styles';
import { ImagemSegura } from '../../components/ui/ImagemSegura';
import { loja } from '../../config/loja';
import { buscarPlanoPorId } from '../../config/planos';
import { formatarMoeda } from '../../lib/formatarMoeda';
import { useAssinaturasAtivas } from '../planos/useAssinaturasAtivas';
import { usePedido } from './PedidoContext';
import { useProdutos } from './useProdutos';
import * as S from './MeuPedidoPage.styles';

export function MeuPedidoPage() {
  const navigate = useNavigate();
  const { itens, totalItens, alterarQuantidade, finalizarPedido } = usePedido();
  const { data: produtos, isLoading } = useProdutos();
  const { data: assinaturas } = useAssinaturasAtivas();

  const itensDetalhados = useMemo(() => {
    const mapa = new Map((produtos ?? []).map((p) => [p.id, p]));
    return itens
      .map((item) => {
        const produto = mapa.get(item.produtoId);
        if (!produto) return null;
        return {
          ...produto,
          quantidade: item.quantidade,
          subtotal: produto.preco * item.quantidade,
        };
      })
      .filter(Boolean);
  }, [itens, produtos]);

  const subtotal = useMemo(
    () => itensDetalhados.reduce((soma, item) => soma + item.subtotal, 0),
    [itensDetalhados]
  );

  const maiorDescontoLoja = useMemo(() => {
    return (assinaturas ?? []).reduce((maior, assinatura) => {
      const plano = buscarPlanoPorId(assinatura.planoId);
      return Math.max(maior, plano?.descontoLoja ?? 0);
    }, 0);
  }, [assinaturas]);

  const temDescontoClube = maiorDescontoLoja > 0;
  const desconto = temDescontoClube ? subtotal * maiorDescontoLoja : 0;
  const total = Math.max(0, subtotal - desconto);

  function enviarPedido() {
    if (itensDetalhados.length === 0) return;

    const numero = 1042 + (Date.now() % 900);
    const linhasItens = itensDetalhados.map(
      (item) => `- ${item.quantidade}x ${item.nome} (${formatarMoeda(item.subtotal)})`
    );
    const mensagem = [
      `Olá, ${loja.nome}! Gostaria de fazer o pedido #${numero}:`,
      ...linhasItens,
      temDescontoClube
        ? `Desconto Clube ${loja.nome} (10%): - ${formatarMoeda(desconto)}`
        : null,
      `Total estimado: ${formatarMoeda(total)}`,
    ]
      .filter(Boolean)
      .join('\n');

    const linkWhatsapp = `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(mensagem)}`;

    finalizarPedido({
      numero,
      itens: itensDetalhados.map((item) => ({
        id: item.id,
        nome: item.nome,
        quantidade: item.quantidade,
        subtotal: item.subtotal,
      })),
      subtotal,
      desconto,
      total,
      temDescontoClube,
      linkWhatsapp,
    });

    navigate('/pedido/enviado');
  }

  return (
    <>
      <CabecalhoFoco titulo="Meu pedido" voltarPara="/catalogo" fecharPara="/" />

      <Conteudo>
        <S.Pagina>
          <S.Cabecalho>
            <S.Titulo>Seu carrinho</S.Titulo>
            <S.Subtitulo>
              Envie o resumo direto para o nosso WhatsApp para combinar entrega ou retirada.
            </S.Subtitulo>
          </S.Cabecalho>

          {isLoading && <S.Aviso>Carregando itens do pedido...</S.Aviso>}

          {!isLoading && itensDetalhados.length === 0 && (
            <S.CartaoVazio>
              <S.Aviso>Seu carrinho está vazio no momento.</S.Aviso>
              <S.BotaoExplorar to="/catalogo">Explorar catálogo</S.BotaoExplorar>
            </S.CartaoVazio>
          )}

          {!isLoading && itensDetalhados.length > 0 && (
            <>
              <S.Lista>
                {itensDetalhados.map((item) => (
                  <S.ItemCartao key={item.id}>
                    <S.InfoItem>
                      <ImagemSegura
                        src={item.imagem}
                        alt={item.alt}
                        ComponenteImagem={S.Foto}
                        fallback={
                          <S.FotoVazia>
                            <span className="material-symbols-outlined" aria-hidden="true">
                              {item.icone ?? 'shopping_bag'}
                            </span>
                          </S.FotoVazia>
                        }
                      />
                      <div>
                        <S.NomeItem>
                          <Link to={`/catalogo/${item.id}`}>{item.nome}</Link>
                        </S.NomeItem>
                        <S.PrecoUnitario>{formatarMoeda(item.preco)} un.</S.PrecoUnitario>
                      </div>
                    </S.InfoItem>

                    <S.ControlesItem>
                      <S.ControleQuantidade>
                        <S.BotaoQtd
                          type="button"
                          aria-label={`Diminuir quantidade de ${item.nome}`}
                          onClick={() => alterarQuantidade(item.id, -1)}
                        >
                          -
                        </S.BotaoQtd>
                        <S.ValorQtd>{item.quantidade}x</S.ValorQtd>
                        <S.BotaoQtd
                          type="button"
                          aria-label={`Aumentar quantidade de ${item.nome}`}
                          onClick={() => alterarQuantidade(item.id, 1)}
                        >
                          +
                        </S.BotaoQtd>
                      </S.ControleQuantidade>

                      <S.SubtotalItem>{formatarMoeda(item.subtotal)}</S.SubtotalItem>
                    </S.ControlesItem>
                  </S.ItemCartao>
                ))}
              </S.Lista>

              <S.CartaoResumo>
                <S.Linha>
                  <S.RotuloLinha>
                    Subtotal ({totalItens} {totalItens === 1 ? 'item' : 'itens'})
                  </S.RotuloLinha>
                  <S.ValorLinha>{formatarMoeda(subtotal)}</S.ValorLinha>
                </S.Linha>

                {temDescontoClube && (
                  <S.Linha>
                    <S.RotuloLinha>Desconto Clube {loja.nome} (10%)</S.RotuloLinha>
                    <S.ValorLinha $sucesso>- {formatarMoeda(desconto)}</S.ValorLinha>
                  </S.Linha>
                )}

                <S.LinhaTotal>
                  <S.RotuloTotal>Total estimado</S.RotuloTotal>
                  <S.ValorTotal>{formatarMoeda(total)}</S.ValorTotal>
                </S.LinhaTotal>

                <S.BotaoWhatsapp type="button" onClick={enviarPedido}>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    chat
                  </span>
                  Pedir no WhatsApp
                </S.BotaoWhatsapp>
                <S.BotaoContinuar to="/catalogo">Continuar comprando</S.BotaoContinuar>
              </S.CartaoResumo>
            </>
          )}
        </S.Pagina>
      </Conteudo>
    </>
  );
}
