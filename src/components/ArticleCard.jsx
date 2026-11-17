import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ArticleCard({ item }) {
  return (
    <Link className="article-card" to={'/artigos/' + item.id}>
      <span className="eyebrow">{item.eixo}</span>
      <h3>{item.titulo}</h3>
      <p>{item.resumo}</p>
      <span className="card-link">Ler reflexão <ArrowRight size={17} /></span>
    </Link>
  );
}
