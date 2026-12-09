import * as S from './ProgressoPassos.styles';

// atual = passo em que a pessoa está (1 a 4)
export function ProgressoPassos({ atual, total = 4 }) {
  return (
    <S.Barras
      $total={total}
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={atual}
      aria-label={`Progresso: passo ${atual} de ${total}`}
    >
      {/* Array.from({ length: 4 }) cria 4 posições; i < atual pinta as já concluídas */}
      {Array.from({ length: total }, (_, i) => (
        <S.Barra key={i} $ativa={i < atual} />
      ))}
    </S.Barras>
  );
}