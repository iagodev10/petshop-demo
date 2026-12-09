import { servicos } from '../../config/servicos';
import * as S from './Servicos.styles';

export function Servicos() {
  return (
    <S.Secao>
      <S.Cabecalho>
        <div>
          <S.Etiqueta>01 — Serviços</S.Etiqueta>
          <S.Titulo>Cuidado sob medida</S.Titulo>
        </div>

        <S.BotaoSeta to="/agenda" aria-label="Agendar serviço">
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_forward
          </span>
        </S.BotaoSeta>
      </S.Cabecalho>

      <S.Lista>
        {servicos.map((s) => (
          <S.Cartao key={s.id} to="/agenda">
            <S.MolduraFoto>
              <S.Foto
                src={s.imagem}
                alt={s.alt}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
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