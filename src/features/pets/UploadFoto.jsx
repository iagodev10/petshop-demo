import { useState } from 'react';
import { redimensionarImagem } from '../../lib/imagem';
import * as S from './UploadFoto.styles';

const TAMANHO_MAXIMO = 5 * 1024 * 1024; // 5 MB

// valor = foto atual (texto data URL); onChange recebe a foto nova
export function UploadFoto({ valor, onChange }) {
  const [erro, setErro] = useState('');

  async function aoEscolher(evento) {
    const arquivo = evento.target.files?.[0];
    if (!arquivo) return;

    if (!arquivo.type.startsWith('image/')) {
      setErro('Escolha um arquivo de imagem (JPG ou PNG)');
      return;
    }
    if (arquivo.size > TAMANHO_MAXIMO) {
      setErro('A foto deve ter até 5 MB');
      return;
    }

    try {
      onChange(await redimensionarImagem(arquivo));
      setErro('');
    } catch {
      setErro('Não foi possível ler essa imagem');
    }
  }

  return (
    <S.Linha>
      <S.Moldura>
        {valor ? (
          <S.Previa src={valor} alt="Foto do pet" />
        ) : (
          <span className="material-symbols-outlined" aria-hidden="true">
            add_a_photo
          </span>
        )}
      </S.Moldura>

      <S.Coluna>
        <S.Botao>
          {valor ? 'Trocar foto' : 'Enviar foto do pet'}
          <S.InputOculto type="file" accept="image/*" onChange={aoEscolher} />
        </S.Botao>
        <S.Dica>JPG ou PNG até 5 MB</S.Dica>
        {erro && <S.Erro role="alert">{erro}</S.Erro>}
      </S.Coluna>
    </S.Linha>
  );
}