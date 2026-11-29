import React from 'react';
import { useParams } from 'react-router-dom';
import { ChevronDown, Share2 } from 'lucide-react';
import { tecnicas } from '../data';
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
          <Photo id={item.foto} label="Foto aguardando registro da equipe" />
          <section className="prose">
            <h2>Sobre este saber</h2>
            <p>{item.texto}</p>
            <h2>Memória e transmissão</h2>
            <p>Esses saberes costumam ser aprendidos em casa, olhando e repetindo o gesto de quem já sabe. Por muito tempo foram trabalho de mulheres, feito entre as tarefas do dia e, muitas vezes, fonte de renda da família. Histórias de quem faz serão incluídas aqui depois de entrevistas autorizadas.</p>
            <details>
              <summary>Fontes <ChevronDown size={18} /></summary>
              <p>{item.fonte}</p>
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
            <dt>Município de referência</dt>
            <dd>{item.local || 'Não indicado nas fontes'}</dd>
            <dt>Situação</dt>
            <dd>Pesquisa documental, sem pesquisa de campo</dd>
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
