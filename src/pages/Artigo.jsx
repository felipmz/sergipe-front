import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { artigos } from '../data';
import Page from '../components/Page';
import Breadcrumb from '../components/Breadcrumb';
import Photo from '../components/Photo';

export default function Artigo() {
  const { id } = useParams();
  const a = artigos.find((x) => x.id === id);

  if (!a) return <Page title="Artigo não encontrado" />;

  return (
    <div className="container article-detail">
      <Breadcrumb items={[['O fazer no presente', '/o-fazer-no-presente'], [a.titulo]]} />
      <span className="eyebrow">{a.eixo}</span>
      <h1>{a.titulo}</h1>
      <p className="lead">{a.resumo}</p>
      {a.autora && <p className="source">Texto de {a.autora}</p>}
      {a.foto && <Photo id={a.foto} />}
      <div className="prose">
        {a.paragrafos.map((paragrafo) => <p key={paragrafo}>{paragrafo}</p>)}
        {a.fotos?.length > 0 && (
          <div className="photo-gallery">
            {a.fotos.map((foto) => <Photo key={foto} id={foto} />)}
          </div>
        )}
        {a.secoes?.map(({ titulo, texto, fotos }) => (
          <section key={titulo}>
            <h2>{titulo}</h2>
            {texto && <p>{texto}</p>}
            <div className="photo-gallery">
              {fotos.map((foto) => <Photo key={foto} id={foto} />)}
            </div>
          </section>
        ))}
        {(a.fonte || a.referencias?.length > 0) && (
          <details>
            <summary>Notas e referências <ChevronDown size={18} /></summary>
            {a.fonte && <p>{a.fonte}</p>}
            {a.referencias && (
              <ul>
                {a.referencias.map(([nome, url]) => (
                  <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{nome}</a></li>
                ))}
              </ul>
            )}
          </details>
        )}
        <h2>Continue lendo</h2>
        {artigos.filter((x) => x.id !== id).slice(0, 2).map((x) => (
          <p key={x.id}>
            <Link to={'/artigos/' + x.id}>{x.titulo} <ArrowRight size={15} /></Link>
          </p>
        ))}
      </div>
    </div>
  );
}
