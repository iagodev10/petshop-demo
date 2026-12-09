import { loja } from '../../config/loja';
import * as S from './Hero.styles';
// import hero from '../../../public/image/hero.jpg';

// Foto do hero: fica em public/imagens/hero.jpg
const IMAGEM_HERO = '/image/hero.jpg';

export function Hero() {
  return (
    <S.Secao>
      <S.Foto
        src={IMAGEM_HERO}
        alt="Golden Retriever feliz recém-saído do banho"
        // Se a foto não existir, esconde a imagem quebrada e fica só o fundo verde
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
      <S.Degrade aria-hidden="true" />

      <S.Topo>
        <S.Etiquetas>
          <S.EtiquetaLocal>
            <span className="material-symbols-outlined" aria-hidden="true">
              verified
            </span>
            {loja.localizacao}
          </S.EtiquetaLocal>

          {/* Texto fixo por enquanto: virá da tela de lembretes */}
          <S.EtiquetaLembrete to="/lembretes">
            <span className="material-symbols-outlined" aria-hidden="true">
              notifications
            </span>
            Thor: 25 dias sem banho
          </S.EtiquetaLembrete>
        </S.Etiquetas>

        <S.Titulo>{loja.nome}</S.Titulo>
      </S.Topo>

      <S.Base>
        <S.Textos>
          <S.Chamada>Cuidado que seu pet ama.</S.Chamada>
          <S.Descricao>
            Banho e tosa sem estresse, preço automático por porte e planos mensais com
            economia real.
          </S.Descricao>
        </S.Textos>

        <S.Botoes>
          <S.BotaoPrincipal to="/agenda">
            <span>Agendar banho</span>
            <S.CirculoSeta>
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_forward
              </span>
            </S.CirculoSeta>
          </S.BotaoPrincipal>

          <S.BotaoSecundario to="/planos">Ver planos</S.BotaoSecundario>
        </S.Botoes>
      </S.Base>
    </S.Secao>
  );
}