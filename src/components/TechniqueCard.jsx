import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { fotos } from '../data';
import Photo from './Photo';

export default function TechniqueCard({ item }) {
  return (
    <Link className="content-card" to={'/catalogo/' + item.id}>
      {fotos[item.foto] && <Photo id={item.foto} caption={false} />}
      <div className="card-body">
        <span className="eyebrow">{item.tipo}{item.local && ' · ' + item.local}</span>
        <h3>{item.nome}</h3>
        <p>{item.resumo}</p>
        <span className="card-link">Conhecer técnica <ArrowRight size={17} /></span>
      </div>
    </Link>
  );
}
