import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Placeholder from './Placeholder';

export default function PersonCard({ item }) {
  return (
    <Link className="content-card" to={'/vozes/' + item.id}>
      <Placeholder label="Retrato pendente de autorização" tall />
      <div className="card-body">
        <span className="eyebrow">{item.local}</span>
        <h3>{item.nome}</h3>
        <p>{item.tecnica} · Perfil demonstrativo sem identificação pessoal</p>
        <span className="card-link">Conhecer história <ArrowRight size={17} /></span>
      </div>
    </Link>
  );
}
