import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatarMoeda } from '../../lib/formatarMoeda';
import { usePedido } from './PedidoContext';
import { useProdutos } from './useProdutos';
import * as S from './CatalogoPage.styles';

const categorias = [
  { id: 'todos', label: 'Todos' },
  { id: 'racao', label: 'Ração' },
  { id: 'acessorios', label: 'Acessórios' },
  { id: 'higiene', label: 'Higiene' },
  { id: 'brinquedos', label: 'Brinquedos' },
];

export function CatalogoPage() {
  const { data: produtos, isLoading, isError } = useProdutos();
  const { adicionar } = usePedido();

  const [categoria, setCategoria] = useState('todos');
  const [busca, setBusca] = useState('');
  const [recenteId, setRecenteId] = useState(null);

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return (produtos ?? []).filter((produto) => {
      const bateCategoria = categoria === 'todos' || produto.categoria === categoria;
      const bateBusca = !termo || produto.nome.toLowerCase().includes(termo);
      return bateCategoria && bateBusca;
    });
  }, [produtos, categoria, busca]);

  function adicionarItem(produtoId) {
    adicionar(produtoId, 1);
    setRecenteId(produtoId);
    setTimeout(() => {
      setRecenteId((atual) => (atual === produtoId ? null : atual));
    }, 1200);
  }

  return (
    <S.Pagina>
      <S.Cabecalho>
        <div>
          <S.Titulo>Catálogo petshop</S.Titulo>
          <S.Subtitulo>Monte seu pedido e finalize direto pelo WhatsApp.</S.Subtitulo>
        </div>

        <S.CampoBusca>
          <span className="material-symbols-outlined" aria-hidden="true">
            search
          </span>
          <S.InputBusca
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar produto..."
            aria-label="Buscar produto"
          />
        </S.CampoBusca>
      </S.Cabecalho>

      <S.Categorias role="tablist" aria-label="Filtrar por categoria">
        {categorias.map((cat) => (
          <S.PilulaCategoria
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={categoria === cat.id}
            $ativa={categoria === cat.id}
            onClick={() => setCategoria(cat.id)}
          >
            {cat.label}
          </S.PilulaCategoria>
        ))}
      </S.Categorias>

      {isLoading && <S.Aviso>Carregando catálogo...</S.Aviso>}
      {isError && (
        <S.Aviso>Não foi possível carregar os produtos. Tente novamente.</S.Aviso>
      )}

      {!isLoading && !isError && filtrados.length === 0 && (
        <S.Aviso>Nenhum produto encontrado para essa busca.</S.Aviso>
      )}

      {!isLoading && !isError && filtrados.length > 0 && (
        <S.Grade>
          {filtrados.map((produto) => {
            const adicionado = recenteId === produto.id;
            return (
              <S.Cartao key={produto.id}>
                <div>
                  <S.LinkImagem to={`/catalogo/${produto.id}`}>
                    {produto.imagem ? (
                      <S.Foto src={produto.imagem} alt={produto.alt} />
                    ) : (
                      <S.FotoVazia>
                        <span className="material-symbols-outlined" aria-hidden="true">
                          {produto.icone ?? 'shopping_bag'}
                        </span>
                      </S.FotoVazia>
                    )}
                  </S.LinkImagem>

                  <S.SeloCategoria>{produto.categoriaLabel}</S.SeloCategoria>
                  <S.Nome>
                    <Link to={`/catalogo/${produto.id}`}>{produto.nome}</Link>
                  </S.Nome>
                  <S.Preco>{formatarMoeda(produto.preco)}</S.Preco>
                </div>

                <S.BotaoAdicionar
                  type="button"
                  $adicionado={adicionado}
                  onClick={() => adicionarItem(produto.id)}
                >
                  {adicionado ? 'Adicionado ✓' : 'Adicionar ao pedido'}
                </S.BotaoAdicionar>
              </S.Cartao>
            );
          })}
        </S.Grade>
      )}
    </S.Pagina>
  );
}
