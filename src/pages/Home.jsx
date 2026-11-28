import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { tecnicas, pessoas, artigos, projeto } from '../data';
import Photo from '../components/Photo';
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
            <span className="eyebrow">Bordado · Renda · Crochê</span>
            <h1>
              Cada <em>ponto</em> guarda uma história.
            </h1>
            <p>Bordadeiras, rendeiras e crocheteiras de Sergipe transformam linha em memória. Este site é um convite para conhecer esses saberes, as mãos que os mantêm vivos e as cidades do interior onde eles nasceram.</p>
            <div className="button-row">
              <Link className="btn" to="/catalogo">Explorar o catálogo <ArrowRight size={18} /></Link>
              <Link className="btn secondary" to="/contato">{projeto.slogan}</Link>
            </div>
          </div>
          <div className="hero-visual">
            <Photo id="maosCroche" tall />
            <span className="hero-stamp">Faça parte<br />da nossa<br />história</span>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="feature-grid">
          <div>
            <span className="eyebrow">Sergipanidade</span>
            <h2>Um convite à sergipanidade</h2>
            <p>Sergipanidade é o jeito de ser de Sergipe: o orgulho do que é nosso, das festas, da comida, da fala e dos saberes que passam de mão em mão dentro das famílias. Conhecer o bordado e a renda do nosso estado é uma forma de reconhecer essa identidade.</p>
            <p>E esses saberes estão por toda parte. Segundo o IBGE, 70 dos 75 municípios sergipanos tinham produção de bordado em 2006.</p>
            <p className="source">Fonte: Sebrae/ESPM, Estudo de mercado: bordados e rendas, 2008, p. 37.</p>
          </div>
          <Photo id="mercado" />
        </div>
      </section>

      <section className="section section-tint">
        <div className="container feature-grid">
          <Photo id={null} label="Foto da renda irlandesa de Divina Pastora: aguardando registro" />
          <div>
            <span className="eyebrow">Patrimônio imaterial</span>
            <h2>A renda irlandesa de Divina Pastora</h2>
            <blockquote>
              “Passada de geração em geração, a técnica, exigente de destreza e vagar, está incorporada à formação, rotina e vida das mulheres de Divina Pastora.”
            </blockquote>
            <p>Em 2008, o modo de fazer a renda irlandesa da cidade foi registrado pelo Iphan como patrimônio cultural imaterial do Brasil.</p>
            <p className="source">Fonte: Sebrae, Artesanato Brasil, 2016, p. 43.</p>
            <Link className="btn" to="/catalogo/renda-irlandesa">Conhecer a renda irlandesa <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="feature-grid">
          <div>
            <span className="eyebrow">Interior de Sergipe</span>
            <h2>Tobias Barreto, capital do bordado</h2>
            <p>No centro-sul do estado, Tobias Barreto é conhecida como capital nacional do bordado. Nos povoados, bordadeiras produzem peças de cama, mesa e banho, criando os próprios desenhos e ensinando o ofício de mãe para filha. A cidade também é polo de confecções, com fábricas, lojas e uma feira tradicional no centro.</p>
            <p className="source">Fonte: Sebrae/ESPM, Estudo de mercado: bordados e rendas, 2008, p. 21–22.</p>
            <Link className="btn" to="/catalogo/bordado-tobias-barreto">Conhecer o bordado <ArrowRight size={18} /></Link>
          </div>
          <Photo id="tobiasBarreto" />
        </div>
      </section>

      <section className="quote-band">
        <div className="container quote-grid">
          <span className="quote-mark">“</span>
          <div>
            <h2>Por muito tempo, bordar e rendar foi trabalho de mulher. Hoje, também é um jeito de desacelerar.</h2>
            <p>As técnicas passaram de avó para mãe e de mãe para filha, entre o cuidado da casa e a renda da família. Agora elas também atraem quem quer um tempo longe das telas, com atenção no gesto e na linha.</p>
            <Link className="light-link" to="/artigos/novas-maos">Ler sobre novas mãos <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHead eyebrow="Saberes e técnicas" title="Do bilro ao ponto-cruz" to="/catalogo" link="Explorar catálogo" />
        <div className="card-grid">
          {tecnicas.slice(1, 4).map((t) => <TechniqueCard key={t.id} item={t} />)}
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHead eyebrow="Memórias e encontros" title="Vozes de quem faz" to="/vozes" link="Conhecer as vozes" />
          <p className="section-intro">Histórias contadas em primeira pessoa, com respeito ao direito de cada participante decidir o que deseja compartilhar.</p>
          <div className="card-grid">
            {pessoas.slice(0, 3).map((p) => <PersonCard key={p.id} item={p} />)}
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
