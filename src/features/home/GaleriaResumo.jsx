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
            <S.Foto
              src={pet.imagem}
              alt={pet.alt}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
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