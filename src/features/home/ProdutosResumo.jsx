import { ImagemSegura } from '../../components/ui/ImagemSegura';
import { produtos } from '../../services/mock/dados/produtos';
import { formatarMoeda } from '../../lib/formatarMoeda';
import * as C from './ResumoCard.styles';
import * as S from './ProdutosResumo.styles';

export function ProdutosResumo() {
  return (
    <C.Cartao>
      <C.Cabecalho>
        <div>
          <C.Etiqueta>04 — Produtos</C.Etiqueta>
          <C.Titulo>Peça pelo WhatsApp</C.Titulo>
        </div>
        <C.BotaoSeta to="/catalogo" aria-label="Ver catálogo de produtos">
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_forward
          </span>
        </C.BotaoSeta>
      </C.Cabecalho>

      <S.Grade>
        {produtos.slice(0, 2).map((p) => (
          <S.Item key={p.id} to={`/catalogo/${p.id}`}>
            <ImagemSegura
              src={p.imagem}
              alt={p.alt}
              ComponenteImagem={S.Foto}
              fallback={
                <S.FotoVazia>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {p.icone ?? 'shopping_bag'}
                  </span>
                </S.FotoVazia>
              }
            />
            <S.Textos>
              <S.Nome>{p.nome}</S.Nome>
              <S.Preco>{formatarMoeda(p.preco)}</S.Preco>
            </S.Textos>
          </S.Item>
        ))}
      </S.Grade>

      <C.Texto>
        Rações selecionadas, acessórios e higiene entregues no mesmo dia em Pinheiros.
      </C.Texto>
    </C.Cartao>
  );
}