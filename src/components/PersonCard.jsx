import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Photo from './Photo';

export default function PersonCard({ item }) {
  return (
    <Link className="content-card" to={'/vozes/' + item.id}>
      {item.foto && <Photo id={item.foto} caption={false} />}
      <div className="card-body">
        <span className="eyebrow">{item.local}</span>
        <h3>{item.titulo}</h3>
        <p>{item.resumo}</p>
        <span className="card-link">Ler entrevista <ArrowRight size={17} /></span>
      </div>
    </Link>
  );
}
