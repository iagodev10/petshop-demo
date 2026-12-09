import * as S from './Destaques.styles';

// Dados da faixa. Para mudar um número ou texto, edite aqui.
// "tom" escolhe a cor do círculo: primaria, secundaria, sucesso ou neutro
const destaques = [
  { icone: 'star', tom: 'primaria', valor: '4,9 ★', rotulo: '+1.240 avaliações' },
  { icone: 'workspace_premium', tom: 'secundaria', valor: '8 anos', rotulo: 'De experiência' },
  { icone: 'spa', tom: 'sucesso', valor: '100%', rotulo: 'Produtos veganos' },
  { icone: 'local_taxi', tom: 'neutro', valor: 'Táxi Dog', rotulo: 'Busca e leva seguro' },
];

export function Destaques() {
  return (
    <S.Secao>
      {destaques.map((d) => (
        <S.Cartao key={d.rotulo}>
          <S.CirculoIcone $tom={d.tom}>
            <span className="material-symbols-outlined" aria-hidden="true">
              {d.icone}
            </span>
          </S.CirculoIcone>

          <S.Textos>
            <S.Valor>{d.valor}</S.Valor>
            <S.Rotulo>{d.rotulo}</S.Rotulo>
          </S.Textos>
        </S.Cartao>
      ))}
    </S.Secao>
  );
}