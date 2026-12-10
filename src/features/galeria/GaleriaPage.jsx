import { useEffect, useMemo, useState } from 'react';
import { ImagemSegura } from '../../components/ui/ImagemSegura';
import { useAgendamento } from '../agenda/AgendamentoContext';
import { useGaleria } from './useGaleria';
import * as S from './GaleriaPage.styles';

const filtros = [
  { id: 'todos', label: 'Todos' },
  { id: 'cao', label: 'Cães' },
  { id: 'gato', label: 'Gatos' },
];

export function GaleriaPage() {
  const { data: itens, isLoading, isError } = useGaleria();
  const { atualizar } = useAgendamento();
  const [filtro, setFiltro] = useState('todos');
  const [selecionado, setSelecionado] = useState(null);

  const filtrados = useMemo(
    () =>
      (itens ?? []).filter(
        (item) => filtro === 'todos' || item.especie === filtro
      ),
    [itens, filtro]
  );

  useEffect(() => {
    if (!selecionado) return undefined;
    function aoPressionar(evento) {
      if (evento.key === 'Escape') {
        setSelecionado(null);
      }
    }
    window.addEventListener('keydown', aoPressionar);
    return () => window.removeEventListener('keydown', aoPressionar);
  }, [selecionado]);

  return (
    <S.Pagina>
      <S.Cabecalho>
        <div>
          <S.Etiqueta>03 — Galeria</S.Etiqueta>
          <S.Titulo>Pets atendidos</S.Titulo>
          <S.Subtitulo>
            Toque em qualquer foto para ver o nome do pet e o serviço realizado.
          </S.Subtitulo>
        </div>

        <S.Filtros role="tablist" aria-label="Filtrar galeria por espécie">
          {filtros.map((opcao) => (
            <S.PilulaFiltro
              key={opcao.id}
              type="button"
              role="tab"
              aria-selected={filtro === opcao.id}
              $ativo={filtro === opcao.id}
              onClick={() => setFiltro(opcao.id)}
            >
              {opcao.label}
            </S.PilulaFiltro>
          ))}
        </S.Filtros>
      </S.Cabecalho>

      {isLoading && <S.Aviso>Carregando galeria...</S.Aviso>}
      {isError && (
        <S.Aviso>Não foi possível carregar a galeria. Tente novamente.</S.Aviso>
      )}

      {!isLoading && !isError && (
        <S.Grade>
          {filtrados.map((item) => (
            <S.CartaoFoto
              key={item.id}
              type="button"
              onClick={() => setSelecionado(item)}
            >
              <ImagemSegura
                src={item.imagem}
                alt={item.alt}
                ComponenteImagem={S.Foto}
                fallback={
                  <S.FotoVazia>
                    <span className="material-symbols-outlined" aria-hidden="true">
                      pets
                    </span>
                  </S.FotoVazia>
                }
              />

              <S.SeloEspecie>
                {item.especie === 'gato' ? 'Gatos' : 'Cães'}
              </S.SeloEspecie>

              <S.Sobreposicao>
                <S.NomePet>{item.nome}</S.NomePet>
                <S.ServicoPet>{item.servico}</S.ServicoPet>
              </S.Sobreposicao>
            </S.CartaoFoto>
          ))}
        </S.Grade>
      )}

      {selecionado && (
        <S.FundoModal
          role="dialog"
          aria-modal="true"
          aria-labelledby="galeria-modal-titulo"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelecionado(null);
          }}
        >
          <S.JanelaModal>
            <S.CaixaFotoModal>
              <ImagemSegura
                src={selecionado.imagem}
                alt={selecionado.alt}
                ComponenteImagem={S.FotoModal}
                fallback={
                  <S.FotoVazia>
                    <span className="material-symbols-outlined" aria-hidden="true">
                      pets
                    </span>
                  </S.FotoVazia>
                }
              />
              <S.BotaoFechar
                type="button"
                aria-label="Fechar"
                onClick={() => setSelecionado(null)}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </S.BotaoFechar>
            </S.CaixaFotoModal>

            <S.RodapeModal>
              <div>
                <S.TituloModal id="galeria-modal-titulo">
                  {selecionado.nome}
                </S.TituloModal>
                <S.ServicoModal>
                  {selecionado.servicoCompleto || selecionado.servico}
                </S.ServicoModal>
              </div>
              <S.BotaoAgendar
                to="/agenda"
                onClick={() =>
                  atualizar({
                    petId: null,
                    servicos: selecionado.servicos ?? ['banho'],
                    data: null,
                    hora: null,
                    remarcarDeId: null,
                  })
                }
              >
                Agendar igual
              </S.BotaoAgendar>
            </S.RodapeModal>
          </S.JanelaModal>
        </S.FundoModal>
      )}
    </S.Pagina>
  );
}
