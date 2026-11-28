import React from 'react';
import { fotos } from '../data';
import Placeholder from './Placeholder';

// Mostra uma foto de `fotos` com legenda e crédito; sem foto, cai no Placeholder.
export default function Photo({ id, label, tall = false, caption = true }) {
  const foto = fotos[id];
  if (!foto) return <Placeholder label={label} tall={tall} />;

  return (
    <figure className={'photo ' + (tall ? 'tall' : '')}>
      <img src={foto.src} alt={foto.alt} loading="lazy" />
      {caption && (
        <figcaption>
          {foto.legenda} · Foto: <a href={foto.url} target="_blank" rel="noreferrer">{foto.credito}</a> ({foto.licenca})
        </figcaption>
      )}
    </figure>
  );
}
