import React from 'react';
import { Link } from 'react-router-dom';

export default function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="Caminho de navegação">
      <Link to="/">Início</Link>
      {items.map(([name, url]) => (
        <React.Fragment key={name}>
          <span aria-hidden="true">/</span>
          {url ? <Link to={url}>{name}</Link> : <span aria-current="page">{name}</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}
