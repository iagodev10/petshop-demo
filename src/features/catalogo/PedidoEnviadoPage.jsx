import { loja } from '../../config/loja';
import { formatarMoeda } from '../../lib/formatarMoeda';
import { usePedido } from './PedidoContext';
import * as S from './PedidoEnviadoPage.styles';

export function PedidoEnviadoPage() {
  const { ultimoPedido, limparCarrinho } = usePedido();

  if (!ultimoPedido) {
    return (
      <S.Tela>
        <S.Cartao>
          <S.Aviso>Nenhum pedido enviado recentemente.</S.Aviso>
          <S.Acoes>
            <S.BotaoPrincipal to="/catalogo">Ir ao catálogo</S.BotaoPrincipal>
            <S.BotaoSecundario to="/">Voltar ao início</S.BotaoSecundario>
          </S.Acoes>
        </S.Cartao>
      </S.Tela>
    );
  }

  return (
    <S.Tela>
      <S.Cartao>
        <S.Selo>
          <span className="material-symbols-outlined" aria-hidden="true">
            chat
          </span>
        </S.Selo>

        <S.Textos>
          <S.Titulo>Pedido pronto no WhatsApp!</S.Titulo>
          <S.Descricao>
            Seu pedido #{ultimoPedido.numero} está pronto para envio no WhatsApp da {loja.nome}{' '}
            com a lista de itens e o valor total de{' '}
            <strong>{formatarMoeda(ultimoPedido.total)}</strong> para você combinar a entrega.
          </S.Descricao>
        </S.Textos>

        <S.Resumo>
          <S.RotuloResumo>Resumo enviado</S.RotuloResumo>
          {ultimoPedido.itens.map((item) => (
            <S.ItemResumo key={item.id}>
              • {item.quantidade}x {item.nome}
            </S.ItemResumo>
          ))}
          <S.TotalResumo>
            {ultimoPedido.temDescontoClube ? 'Total com desconto Clube' : 'Total estimado'}:{' '}
            {formatarMoeda(ultimoPedido.total)}
          </S.TotalResumo>
        </S.Resumo>

        <S.Acoes>
          <S.BotaoWhatsapp
            href={ultimoPedido.linkWhatsapp}
            target="_blank"
            rel="noreferrer"
            onClick={limparCarrinho}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              chat
            </span>
            Abrir conversa no WhatsApp
          </S.BotaoWhatsapp>
          <S.BotaoPrincipal to="/catalogo">Continuar comprando</S.BotaoPrincipal>
          <S.BotaoSecundario to="/">Voltar ao início</S.BotaoSecundario>
        </S.Acoes>
      </S.Cartao>
    </S.Tela>
  );
}
