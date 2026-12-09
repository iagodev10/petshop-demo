import * as S from './Campo.styles';

// Envolve um campo: rótulo em cima, mensagem de erro (ou dica) embaixo
export function Campo({ rotulo, erro, dica, children }) {
  return (
    <S.Wrapper>
      <S.Rotulo>{rotulo}</S.Rotulo>
      {children}
      {erro ? <S.Erro role="alert">{erro}</S.Erro> : dica && <S.Dica>{dica}</S.Dica>}
    </S.Wrapper>
  );
}