import * as S from './SeletorPilulas.styles';

// opcoes = [{ valor: 'pequeno', rotulo: 'Pequeno' }, ...]
export function SeletorPilulas({ rotulo, opcoes, valor, onChange, erro }) {
  return (
    <S.Grupo role="radiogroup" aria-label={rotulo}>
      <S.Rotulo>{rotulo}</S.Rotulo>

      <S.Grade $colunas={opcoes.length}>
        {opcoes.map((opcao) => (
          <S.Pilula
            key={opcao.valor}
            type="button"
            role="radio"
            aria-checked={valor === opcao.valor}
            $ativo={valor === opcao.valor}
            onClick={() => onChange(opcao.valor)}
          >
            {opcao.rotulo}
          </S.Pilula>
        ))}
      </S.Grade>

      {erro && <S.Erro role="alert">{erro}</S.Erro>}
    </S.Grupo>
  );
}