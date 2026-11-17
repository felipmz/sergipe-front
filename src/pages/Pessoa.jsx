import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronDown, Headphones } from 'lucide-react';
import { pessoas } from '../data';
import Page from '../components/Page';
import Breadcrumb from '../components/Breadcrumb';
import Placeholder from '../components/Placeholder';

export default function Pessoa() {
  const { id } = useParams();
  const p = pessoas.find((x) => x.id === id);

  if (!p) return <Page title="Perfil não encontrado" />;

  return (
    <div className="container detail">
      <Breadcrumb items={[['Vozes', '/vozes'], [p.nome]]} />
      <div className="detail-grid">
        <div>
          <span className="eyebrow">Vozes · {p.local}</span>
          <h1>{p.nome}</h1>
          <p className="lead">Um espaço reservado para histórias de vida e práticas ligadas a {p.tecnica.toLowerCase()}.</p>
          <Placeholder label="Retrato não publicado — aguardando consentimento" />
          <section className="prose">
            <h2>Uma história para escutar</h2>
            <p>Este perfil é ilustrativo. Nenhum nome, fala, fotografia ou voz de participante foi inserido sem consentimento.</p>
            <h2>Entrevista em áudio</h2>
            <div className="audio-empty">
              <Headphones size={28} />
              <div>
                <strong>Áudio ainda não disponível</strong>
                <p>Quando autorizado, o player oferecerá controles nativos e transcrição integral.</p>
              </div>
            </div>
            <details>
              <summary>Transcrição <ChevronDown size={18} /></summary>
              <p>Transcrição pendente. Não há entrevista real associada a este exemplo.</p>
            </details>
            <h2>Trajetória e saberes</h2>
            <p>O conteúdo final será construído em diálogo com a pessoa retratada, incluindo revisão e possibilidade de retirada.</p>
          </section>
        </div>
        <aside className="info-panel">
          <h2>Sobre este perfil</h2>
          <dl>
            <dt>Localidade</dt>
            <dd>{p.local} (município)</dd>
            <dt>Saber relacionado</dt>
            <dd>{p.tecnica}</dd>
            <dt>Estado</dt>
            <dd>Perfil demonstrativo</dd>
            <dt>Contato pessoal</dt>
            <dd>Não publicado</dd>
          </dl>
          <Link className="text-link" to="/vozes">Voltar às vozes <ArrowRight size={17} /></Link>
        </aside>
      </div>
    </div>
  );
}
