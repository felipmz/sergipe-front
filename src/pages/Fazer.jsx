import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { artigos } from '../data';
import Page from '../components/Page';
import Photo from '../components/Photo';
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
            <h2>Novas mãos, antigos saberes</h2>
            <p>Uma leitura sobre o trabalho das artesãs e a atenção que se aprende no ritmo de cada ponto.</p>
            <Link className="btn" to="/artigos/novas-maos">Ler o artigo <ArrowRight size={17} /></Link>
          </div>
          <Photo id="maosCroche" />
        </div>
        <SectionHead eyebrow="Leituras" title="Temas para pensar" />
        <div className="article-grid">
          {artigos.filter((a) => a.id !== 'novas-maos').map((a) => <ArticleCard key={a.id} item={a} />)}
        </div>
      </section>
    </Page>
  );
}
