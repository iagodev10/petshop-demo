import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { tutorDemo } from '../../config/demo';
import { Campo } from '../../components/ui/Campo';
import { Entrada, AreaTexto } from '../../components/ui/Campo.styles';
import { SeletorPilulas } from '../../components/ui/SeletorPilulas';
import { UploadFoto } from './UploadFoto';
import { petSchema } from './petSchema';
import { useTutor } from './useTutor';
import * as S from './FormularioPet.styles';

const opcoesEspecie = [
  { valor: 'cao', rotulo: 'Cão' },
  { valor: 'gato', rotulo: 'Gato' },
];

const opcoesPorte = [
  { valor: 'pequeno', rotulo: 'Pequeno' },
  { valor: 'medio', rotulo: 'Médio' },
  { valor: 'grande', rotulo: 'Grande' },
];

// Serve para cadastrar E editar: valoresIniciais preenche os campos
export function FormularioPet({
  valoresIniciais,
  onSalvar,
  salvando = false,
  erroEnvio = '',
  textoBotao = 'Salvar pet',
}) {
  const { data: tutor } = useTutor();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, dirtyFields },
  } = useForm({
    resolver: zodResolver(petSchema),
    defaultValues: {
      nome: '',
      especie: '',
      raca: '',
      porte: '',
      idade: '',
      observacoes: '',
      foto: '',
      tutorNome: tutor?.nome ?? tutorDemo.nome,
      tutorTelefone: tutor?.telefone ?? tutorDemo.telefone,
      ...valoresIniciais,
    },
  });

  useEffect(() => {
    if (!tutor || valoresIniciais) return;
    if (!dirtyFields.tutorNome) setValue('tutorNome', tutor.nome);
    if (!dirtyFields.tutorTelefone) setValue('tutorTelefone', tutor.telefone);
  }, [tutor, valoresIniciais, dirtyFields.tutorNome, dirtyFields.tutorTelefone, setValue]);

  // watch = "me avise quando este campo mudar", para pintar a pílula escolhida
  const especie = watch('especie');
  const porte = watch('porte');
  const foto = watch('foto');

  // Os campos de pílula e de foto não são <input> comuns, então gravamos o valor à mão
  const escolher = (campo) => (valor) => setValue(campo, valor, { shouldValidate: true });

  return (
    // noValidate desliga os avisos do navegador: quem valida é o Zod
    <S.Formulario onSubmit={handleSubmit(onSalvar)} noValidate>
      <UploadFoto valor={foto} onChange={(url) => setValue('foto', url)} />

      <S.GradeCampos>
        <Campo rotulo="Nome do pet" erro={errors.nome?.message}>
          <Entrada
            type="text"
            placeholder="Ex.: Thor"
            $erro={!!errors.nome}
            {...register('nome')}
          />
        </Campo>

        <Campo rotulo="Raça" erro={errors.raca?.message}>
          <Entrada
            type="text"
            placeholder="Ex.: Golden Retriever ou SRD"
            $erro={!!errors.raca}
            {...register('raca')}
          />
        </Campo>
      </S.GradeCampos>

      <SeletorPilulas
        rotulo="Espécie"
        opcoes={opcoesEspecie}
        valor={especie}
        onChange={escolher('especie')}
        erro={errors.especie?.message}
      />

      <SeletorPilulas
        rotulo="Porte do pet"
        opcoes={opcoesPorte}
        valor={porte}
        onChange={escolher('porte')}
        erro={errors.porte?.message}
      />

      <Campo
        rotulo="Idade (anos)"
        dica="Filhotes com menos de 1 ano: use 0"
        erro={errors.idade?.message}
      >
        <Entrada
          type="number"
          inputMode="numeric"
          min="0"
          max="30"
          placeholder="Ex.: 3"
          $erro={!!errors.idade}
          {...register('idade')}
        />
      </Campo>

      <Campo rotulo="Observações (alergias, comportamento)" erro={errors.observacoes?.message}>
        <AreaTexto
          rows={3}
          placeholder="Ex.: Alergia a perfume forte, um pouco tímido com secador..."
          $erro={!!errors.observacoes}
          {...register('observacoes')}
        />
      </Campo>

      <S.Tutor>
        <S.TituloTutor>Dados do tutor</S.TituloTutor>

        <S.GradeCampos>
          <Campo rotulo="Seu nome" erro={errors.tutorNome?.message}>
            <Entrada type="text" $erro={!!errors.tutorNome} {...register('tutorNome')} />
          </Campo>

          <Campo rotulo="WhatsApp / Telefone" erro={errors.tutorTelefone?.message}>
            <Entrada
              type="tel"
              inputMode="tel"
              $erro={!!errors.tutorTelefone}
              {...register('tutorTelefone')}
            />
          </Campo>
        </S.GradeCampos>
      </S.Tutor>

      {erroEnvio && <S.ErroEnvio role="alert">{erroEnvio}</S.ErroEnvio>}

      <S.BotaoSalvar type="submit" disabled={salvando}>
        {salvando ? 'Salvando...' : textoBotao}
      </S.BotaoSalvar>
    </S.Formulario>
  );
}