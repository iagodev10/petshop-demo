import { ImagemSegura } from '../../components/ui/ImagemSegura';
import { galeria } from '../../services/mock/dados/galeria';
import * as C from './ResumoCard.styles';
import * as S from './GaleriaResumo.styles';

export function GaleriaResumo() {
  return (
    <C.Cartao>
      <C.Cabecalho>
        <div>
          <C.Etiqueta>03 — Galeria</C.Etiqueta>
          <C.Titulo>Pets atendidos</C.Titulo>
        </div>
        <C.BotaoSeta to="/galeria" aria-label="Ver galeria completa">
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_forward
          </span>
        </C.BotaoSeta>
      </C.Cabecalho>

      <S.Grade>
        {/* slice(0, 3) pega só os 3 primeiros da lista */}
        {galeria.slice(0, 3).map((pet) => (
          <S.Item key={pet.id} to="/galeria">
            <ImagemSegura
              src={pet.imagem}
              alt={pet.alt}
              ComponenteImagem={S.Foto}
              fallback={
                <S.FotoVazia>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    pets
                  </span>
                </S.FotoVazia>
              }
            />
          </S.Item>
        ))}
      </S.Grade>

      <C.Texto>
        Veja o antes e depois de cães e gatos que passaram pelo nosso spa nesta semana.
      </C.Texto>
    </C.Cartao>
  );
}