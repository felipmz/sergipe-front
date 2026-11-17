import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { artigos } from '../data';
import Page from '../components/Page';
import Breadcrumb from '../components/Breadcrumb';
import Placeholder from '../components/Placeholder';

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
      <div className="article-meta">Texto demonstrativo · Aguardando pesquisa e autoria</div>
      <Placeholder label="Imagem de abertura pendente" />
      <div className="prose">
        <h2>Um convite à reflexão</h2>
        <p>Esta é a estrutura editorial do artigo. A versão publicada apresentará argumentos, relatos autorizados e referências verificáveis, distinguindo pesquisa de opinião.</p>
        <p>O trabalho manual é também trabalho, conhecimento e experiência social. Documentá-lo exige atenção ao contexto, à remuneração, às transformações e às vozes de quem o pratica.</p>
        <details>
          <summary>Notas e referências <ChevronDown size={18} /></summary>
          <p>Fontes e referências serão adicionadas após apuração editorial.</p>
        </details>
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
