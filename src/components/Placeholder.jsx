import React from 'react';

export default function Placeholder({ label = 'Registro visual a ser autorizado', tall = false }) {
  return (
    <div className={'placeholder ' + (tall ? 'tall' : '')} role="img" aria-label={label}>
      <div className="thread-art" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <small>{label}</small>
    </div>
  );
}
