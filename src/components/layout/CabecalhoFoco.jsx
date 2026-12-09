import * as S from './CabecalhoFoco.styles';

// fecharPara = '/' é um valor padrão: se a tela não informar, o X leva ao início
export function CabecalhoFoco({ titulo, voltarPara, fecharPara = '/' }) {
  return (
    <S.Cabecalho>
      <S.Pilula>
        <S.BotaoRedondo to={voltarPara} aria-label="Voltar">
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_back
          </span>
        </S.BotaoRedondo>

        <S.Titulo>{titulo}</S.Titulo>

        <S.BotaoRedondo to={fecharPara} aria-label="Fechar e ir para o início">
          <span className="material-symbols-outlined" aria-hidden="true">
            close
          </span>
        </S.BotaoRedondo>
      </S.Pilula>
    </S.Cabecalho>
  );
}