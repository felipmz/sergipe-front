import React from 'react';
import { fotos } from '../data';
import Placeholder from './Placeholder';

// Mostra uma foto de `fotos` com legenda e crédito; sem foto, cai no Placeholder.
export default function Photo({ id, label, tall = false, caption = true, loading = 'lazy' }) {
  const foto = fotos[id];
  if (!foto) return <Placeholder label={label} tall={tall} />;

  return (
    <figure className={'photo ' + (tall ? 'tall' : '')}>
      <img src={foto.src} alt={foto.alt} loading={loading} />
      {caption && (
        <figcaption>
          {foto.legenda}
          {foto.credito && (
            <> · Foto de {foto.url ? (
              <a href={foto.url} target="_blank" rel="noreferrer">{foto.credito}</a>
            ) : foto.credito}</>
          )}
          {foto.cedidaPor && ' · Imagem cedida por ' + foto.cedidaPor}
          {foto.licenca && ' (' + foto.licenca + ')'}
        </figcaption>
      )}
    </figure>
  );
}
