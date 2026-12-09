import { useNavigate } from 'react-router-dom';
import { CabecalhoFoco } from '../../components/layout/CabecalhoFoco';
import { Conteudo } from '../../components/layout/LayoutFoco.styles';
import { FormularioPet } from './FormularioPet';
import { useCriarPet } from './useCriarPet';
import * as S from './CadastroPetPage.styles';

export function CadastroPetPage() {
  const navigate = useNavigate();
  const criarPet = useCriarPet();

  function salvar(dados) {
    // O campo idade vem como texto do formulário; o serviço espera número
    criarPet.mutate(
      { ...dados, idade: Number(dados.idade) },
      {
        // "novoPet" é o que o serviço devolveu; usamos o id dele no endereço
        onSuccess: (novoPet) => navigate(`/pets/${novoPet.id}/cadastrado`),
      }
    );
  }

  return (
    <>
      <CabecalhoFoco titulo="Cadastro de pet" voltarPara="/pets" />

      <Conteudo>
        <S.Cartao>
          <div>
            <S.Titulo>Novo pet</S.Titulo>
            <S.Subtitulo>
              Preencha os dados para calcular os preços certos para o porte do seu pet.
            </S.Subtitulo>
          </div>

          <FormularioPet
            onSalvar={salvar}
            salvando={criarPet.isPending}
            erroEnvio={criarPet.isError ? 'Não foi possível salvar. Tente novamente.' : ''}
          />
        </S.Cartao>
      </Conteudo>
    </>
  );
}