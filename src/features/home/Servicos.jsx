import { ImagemSegura } from '../../components/ui/ImagemSegura';
import { servicos } from '../../config/servicos';
import { useAgendamento } from '../agenda/AgendamentoContext';
import * as S from './Servicos.styles';

export function Servicos() {
  const { atualizar, limpar } = useAgendamento();

  return (
    <S.Secao>
      <S.Cabecalho>
        <div>
          <S.Etiqueta>01 — Serviços</S.Etiqueta>
          <S.Titulo>Cuidado sob medida</S.Titulo>
        </div>

        <S.BotaoSeta to="/agenda" aria-label="Agendar serviço" onClick={limpar}>
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_forward
          </span>
        </S.BotaoSeta>
      </S.Cabecalho>

      <S.Lista>
        {servicos.map((s) => (
          <S.Cartao
            key={s.id}
            to="/agenda"
            onClick={() =>
              atualizar({
                petId: null,
                servicos: [s.id],
                data: null,
                hora: null,
                remarcarDeId: null,
              })
            }
          >
            <S.MolduraFoto>
              <ImagemSegura
                src={s.imagem}
                alt={s.alt}
                ComponenteImagem={S.Foto}
                fallback={
                  <S.FotoVazia>
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {s.icone ?? 'pets'}
                    </span>
                  </S.FotoVazia>
                }
              />
              <S.Preco>A partir de R$ {s.precoInicial}</S.Preco>
            </S.MolduraFoto>

            <S.Corpo>
              <div>
                <S.Nome>{s.nome}</S.Nome>
                <S.Descricao>{s.descricao}</S.Descricao>
              </div>
              <S.Acao>
                Agendar
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_forward
                </span>
              </S.Acao>
            </S.Corpo>
          </S.Cartao>
        ))}
      </S.Lista>
    </S.Secao>
  );
}