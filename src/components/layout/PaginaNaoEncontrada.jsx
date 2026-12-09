import * as S from './PaginaNaoEncontrada.styles';

export function PaginaNaoEncontrada() {
  return (
    <S.Secao>
      <S.Selo>
        <span className="material-symbols-outlined" aria-hidden="true">
          pets
        </span>
      </S.Selo>
      <S.Titulo>Página não encontrada</S.Titulo>
      <S.Descricao>
        O endereço que você acessou não existe ou foi movido. Volte ao início para continuar.
      </S.Descricao>
      <S.Acoes>
        <S.BotaoPrincipal to="/">Voltar ao início</S.BotaoPrincipal>
        <S.BotaoSecundario to="/agenda">Agendar banho</S.BotaoSecundario>
      </S.Acoes>
    </S.Secao>
  );
}
