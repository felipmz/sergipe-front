import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronDown, Share2 } from 'lucide-react';
import { fotos, tecnicas } from '../data';
import share from '../utils/share';
import Page from '../components/Page';
import Breadcrumb from '../components/Breadcrumb';
import Photo from '../components/Photo';
import SectionHead from '../components/SectionHead';
import TechniqueCard from '../components/TechniqueCard';

export default function Tecnica() {
  const { id } = useParams();
  const item = tecnicas.find((x) => x.id === id);

  if (!item) return <Page title="Técnica não encontrada" />;

  return (
    <div className="container detail">
      <Breadcrumb items={[['Catálogo', '/catalogo'], [item.nome]]} />
      <div className="detail-grid">
        <div>
          <span className="eyebrow">{item.tipo}{item.local && ' · ' + item.local}</span>
          <h1>{item.nome}</h1>
          <p className="lead">{item.resumo}</p>
          {fotos[item.foto] && !item.fotos?.includes(item.foto) && <Photo id={item.foto} />}
          <section className="prose">
            <h2>Sobre este saber</h2>
            <p>{item.texto}</p>
            {item.relato ? (
              <>
                <h2>{item.relato.titulo}</h2>
                <p className="source">Texto de {item.relato.autora}</p>
                {item.relato.paragrafos.map((paragrafo) => <p key={paragrafo}>{paragrafo}</p>)}
              </>
            ) : (
              <>
                <h2>Memória e transmissão</h2>
                <p>Os pontos se aprendem observando quem já sabe, repetindo os gestos e tirando dúvidas. O trabalho de muitas mulheres nessas técnicas reúne aprendizagem em família, criação e sustento.</p>
              </>
            )}
            {item.fotos?.length > 0 && (
              <div className="photo-gallery">
                {item.fotos.map((foto) => <Photo key={foto} id={foto} />)}
              </div>
            )}
            {item.leitura && (
              <p><Link className="text-link" to={item.leitura[1]}>{item.leitura[0]} <ArrowRight size={17} /></Link></p>
            )}
            <details>
              <summary>Fontes <ChevronDown size={18} /></summary>
              <p>{item.fonte}</p>
              {item.referencias && (
                <ul>
                  {item.referencias.map(([nome, url]) => (
                    <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{nome}</a></li>
                  ))}
                </ul>
              )}
            </details>
          </section>
        </div>
        <aside className="info-panel">
          <h2>Ficha do saber</h2>
          <dl>
            <dt>Técnica</dt>
            <dd>{item.nome}</dd>
            <dt>Categoria</dt>
            <dd>{item.tipo}</dd>
            <dt>Referência geográfica</dt>
            <dd>{item.local || 'Sergipe'}</dd>
            <dt>Situação</dt>
            <dd>{item.relato ? 'Pesquisa documental e relato da equipe' : 'Pesquisa documental, sem pesquisa de campo'}</dd>
          </dl>
          <button className="share-button" onClick={() => share()}>
            <Share2 size={18} /> Compartilhar página
          </button>
        </aside>
      </div>
      <div className="related">
        <SectionHead eyebrow="Continue explorando" title="Outros saberes" to="/catalogo" />
        <div className="card-grid">
          {tecnicas.filter((x) => x.id !== id).slice(0, 3).map((x) => <TechniqueCard key={x.id} item={x} />)}
        </div>
      </div>
    </div>
  );
}
