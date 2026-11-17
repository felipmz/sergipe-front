import React from 'react';
import { useParams } from 'react-router-dom';
import { ChevronDown, Share2 } from 'lucide-react';
import { tecnicas } from '../data';
import share from '../utils/share';
import Page from '../components/Page';
import Breadcrumb from '../components/Breadcrumb';
import Placeholder from '../components/Placeholder';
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
          <span className="eyebrow">{item.tipo} · {item.local}</span>
          <h1>{item.nome}</h1>
          <p className="lead">{item.resumo}</p>
          <Placeholder label="Fotografia da técnica pendente de autorização" />
          <section className="prose">
            <h2>Sobre este saber</h2>
            <p>Esta página demonstra a estrutura prevista para uma ficha de técnica. O conteúdo definitivo deverá ser produzido com pesquisa de campo, identificação das fontes, revisão editorial e autorização de publicação.</p>
            <h2>Como se faz</h2>
            <p>O registro final poderá apresentar materiais, ferramentas, etapas, variações locais e formas de transmissão, respeitando conhecimentos que participantes prefiram manter reservados.</p>
            <h2>Memória e transmissão</h2>
            <p>As informações sobre trajetórias e práticas serão incluídas somente depois de verificadas com as pessoas participantes.</p>
            <details>
              <summary>Fontes, metodologia e verificação <ChevronDown size={18} /></summary>
              <p>Estado: demonstração. Não há entrevistas, registros fotográficos ou referências de campo associados a esta ficha.</p>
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
            <dd>{item.local}</dd>
            <dt>Situação</dt>
            <dd>Exemplo não verificado</dd>
            <dt>Autorização de mídia</dt>
            <dd>Não disponível</dd>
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
