import { useState } from 'react';

// Renderiza <img> e, se a URL falhar ao carregar ou vier vazia, mostra o fallback sem quebrar o layout
export function ImagemSegura({ src, alt, ComponenteImagem, fallback = null, ...props }) {
  const [erroSrc, setErroSrc] = useState(null);

  if (!src || erroSrc === src) {
    return fallback;
  }

  const Tag = ComponenteImagem || 'img';
  return <Tag src={src} alt={alt} onError={() => setErroSrc(src)} {...props} />;
}
