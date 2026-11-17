import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { artigos } from '../data';
import Page from '../components/Page';
import Placeholder from '../components/Placeholder';
import SectionHead from '../components/SectionHead';
import ArticleCard from '../components/ArticleCard';

export default function Fazer() {
  return (
    <Page
      eyebrow="Ideias e reflexões"
      title="O fazer no presente"
      intro="O trabalho manual dialoga com o tempo, a renda, a transmissão de saberes e as tecnologias contemporâneas."
    >
      <section className="container section compact">
        <div className="feature-grid editorial-feature">
          <div>
            <span className="eyebrow">Série editorial</span>
            <h2>Novas mãos, antigos saberes</h2>
            <p>Uma proposta para acompanhar novas gerações na aprendizagem e reinvenção de práticas manuais.</p>
            <Link className="btn" to="/artigos/novas-maos">Conhecer a série <ArrowRight size={17} /></Link>
          </div>
          <Placeholder label="Imagem da série pendente de produção" />
        </div>
        <SectionHead eyebrow="Leituras" title="Temas para pensar" />
        <div className="article-grid">
          {artigos.map((a) => <ArticleCard key={a.id} item={a} />)}
        </div>
      </section>
    </Page>
  );
}
