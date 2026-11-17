import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { tecnicas, pessoas, artigos } from '../data';
import Placeholder from '../components/Placeholder';
import SectionHead from '../components/SectionHead';
import TechniqueCard from '../components/TechniqueCard';
import PersonCard from '../components/PersonCard';
import ArticleCard from '../components/ArticleCard';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Memória · Ofício · Território</span>
            <h1>
              Há histórias que só as <em>mãos</em> sabem contar.
            </h1>
            <p>Um encontro com as pessoas, os gestos e os saberes manuais que atravessam Sergipe — e continuam se reinventando.</p>
            <div className="button-row">
              <Link className="btn" to="/catalogo">Explorar o catálogo <ArrowRight size={18} /></Link>
              <Link className="btn secondary" to="/vozes">Ouvir as vozes</Link>
            </div>
            <span className="hero-note">Um acervo para descobrir sem pressa.</span>
          </div>
          <div className="hero-visual">
            <Placeholder label="Fotografia autoral do projeto — aguardando autorização" tall />
            <span className="hero-stamp">O saber vive<br />em quem faz.</span>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHead eyebrow="Saberes e técnicas" title="Cada ponto guarda uma história" to="/catalogo" link="Explorar catálogo" />
        <div className="card-grid">
          {tecnicas.slice(0, 3).map((t) => <TechniqueCard key={t.id} item={t} />)}
        </div>
      </section>

      <section className="quote-band">
        <div className="container quote-grid">
          <span className="quote-mark">“</span>
          <div>
            <h2>Preservar não é parar o tempo. É permitir que o conhecimento continue caminhando.</h2>
            <p>Uma proposta de documentação, escuta e valorização do fazer manual.</p>
            <Link className="light-link" to="/sobre">Conheça o projeto <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHead eyebrow="Memórias e encontros" title="Vozes de quem faz" to="/vozes" link="Conhecer as vozes" />
        <p className="section-intro">Histórias contadas em primeira pessoa, com respeito ao direito de cada participante decidir o que deseja compartilhar.</p>
        <div className="card-grid">
          {pessoas.slice(0, 3).map((p) => <PersonCard key={p.id} item={p} />)}
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHead eyebrow="Território" title="Saberes que têm lugar" to="/mapa" link="Explorar mapa" />
          <div className="feature-grid">
            <Placeholder label="Mapa editorial demonstrativo — sem endereços pessoais" />
            <div>
              <h3>Um território de encontros</h3>
              <p>Descubra municípios associados às técnicas documentadas. A localização pública é aproximada e nunca expõe residências ou oficinas sem autorização.</p>
              <Link className="btn" to="/mapa">Conhecer os lugares <ArrowRight size={18} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHead eyebrow="Reflexões" title="O fazer no presente" to="/o-fazer-no-presente" link="Ler artigos" />
        <div className="article-grid">
          {artigos.slice(0, 3).map((a) => <ArticleCard key={a.id} item={a} />)}
        </div>
      </section>
    </>
  );
}
