import { usePets } from './usePets';

export function TestePets() {
  const { data, isLoading, isError } = usePets();

  if (isLoading) return <p>Carregando...</p>;
  if (isError) return <p>Erro ao carregar.</p>;

  return (
    <ul>
      {data.map((pet) => (
        <li key={pet.id}>
          {pet.nome} — {pet.raca} — porte {pet.porte}
        </li>
      ))}
    </ul>
  );
}