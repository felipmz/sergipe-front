import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { tecnicas, artigos, fotos, pessoas, referencias, projeto } from '../data';
import Photo from '../components/Photo';
import SectionHead from '../components/SectionHead';
import TechniqueCard from '../components/TechniqueCard';
import ArticleCard from '../components/ArticleCard';

export default function Home() {
  const entrevista = pessoas[0];

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Bordado · Renda · Crochê</span>
            <h1>
              Cada <em>ponto</em> guarda uma história.
            </h1>
            <p>Conheça o bordado, a renda e o crochê em Sergipe pelas histórias das artesãs, pelos saberes do interior e pelas peças fotografadas pela equipe.</p>
            <div className="button-row">
              <Link className="btn" to="/catalogo">Explorar o catálogo <ArrowRight size={18} /></Link>
              <Link className="btn secondary" to="/contato">{projeto.slogan}</Link>
            </div>
          </div>
          <div className="hero-visual">
            <Photo id="maosCroche" tall loading="eager" />
          </div>
        </div>
      </section>

      {entrevista && (
        <section className="section section-tint">
          <div className="container feature-grid">
            <div>
              <span className="eyebrow">Vozes de quem faz</span>
              <h2>{entrevista.titulo}</h2>
              <p>{entrevista.resumo}</p>
              <Link className="btn" to={'/vozes/' + entrevista.id}>Ler entrevista <ArrowRight size={18} /></Link>
            </div>
            {entrevista.foto && <Photo id={entrevista.foto} />}
          </div>
        </section>
      )}

      <section className="section container">
        <div className="feature-grid">
          <div>
            <h2>Um convite à sergipanidade</h2>
            <p>Sergipanidade é o sentimento de pertencer a Sergipe e de reconhecer o estado nas lembranças, nas festas e nos modos de viver. Ela aparece nos gestos do dia a dia, como aprender um ponto com uma vizinha ou reconhecer em casa uma toalha bordada por alguém da família.</p>
            <p>Ao conhecer quem faz cada peça, a gente encontra histórias de aprendizagem, trabalho e afeto que ajudam a contar a história de Sergipe.</p>
            <p className="source"><a href="https://sergipe.se.gov.br/noticias/educacao-cultura/governo_do_estado_reforca_sentimento_de_pertencimento_no_dia_da_sergipanidade">Governo de Sergipe · Pertencimento e sergipanidade</a></p>
          </div>
          <Photo id="mercado" />
        </div>
      </section>

      <section className="section section-tint heritage">
        <div className="container feature-grid">
          <div>
            <span className="eyebrow">Patrimônio imaterial</span>
            <h2>A renda irlandesa de Divina Pastora</h2>
            <p>Em Divina Pastora, as rendeiras contornam o desenho com um cordão chamado lacê e preenchem os espaços com pontos de agulha. O saber reúne o jeito de preparar a peça, a prática de cada ponto e o aprendizado entre gerações.</p>
            <p>Em 28 de janeiro de 2009, o Iphan inscreveu esse modo de fazer no Livro de Registro dos Saberes, com Divina Pastora como referência. É patrimônio imaterial porque o reconhecimento recai sobre o saber que permite criar e ensinar a técnica.</p>
            <p className="source"><a href={referencias.iphan[1]}>{referencias.iphan[0]}</a></p>
            <div className="button-row">
              <Link className="btn" to="/catalogo/renda-irlandesa">Conhecer a renda irlandesa <ArrowRight size={18} /></Link>
              <a className="btn secondary" href={referencias.rendeiras[1]} target="_blank" rel="noopener noreferrer">
                Conheça a associação <ArrowRight size={17} />
              </a>
            </div>
          </div>
          {fotos.rendaIrlandesa ? <Photo id="rendaIrlandesa" /> : (
            <div className="heritage-note">
              <h3>O que mantém a renda viva?</h3>
              <p>Em Divina Pastora, a ASDEREN reúne rendeiras. Em parceria com a Artesol, o grupo retomou pontos que estavam caindo em desuso.</p>
            </div>
          )}
        </div>
      </section>

      <section className="section container">
        <div className="feature-grid">
          <div>
            <span className="eyebrow">Interior de Sergipe</span>
            <h2>Tobias Barreto, Capital Sergipana dos Bordados</h2>
            <p>Nos povoados, bordadeiras criam desenhos para peças de cama, mesa e banho e transmitem o ofício entre gerações. No centro da cidade, as lojas, o Mercado de Bordados e a Feira da Coruja mostram como essa produção chega ao público. As fábricas de confecções também fazem parte do polo têxtil do município.</p>
            <p className="source"><a href={referencias.feira[1]}>{referencias.feira[0]}</a></p>
            <Link className="btn" to="/catalogo/bordado-tobias-barreto">Conhecer o bordado <ArrowRight size={18} /></Link>
          </div>
          <Photo id="tobiasBarreto" />
        </div>
      </section>

      <section className="quote-band">
        <div className="container">
          <div>
            <h2>O tempo de quem faz à mão</h2>
            <p>Muitas mulheres ensinaram esses pontos em casa e fizeram do ofício uma fonte de renda. Hoje, quem busca uma pausa nas telas também pode descobrir, no ritmo da agulha, um jeito de exercitar a atenção e aprender com outras pessoas.</p>
            <Link className="light-link" to="/artigos/novas-maos">Ler sobre novas mãos <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHead title="Bordado, renda e crochê" to="/catalogo" link="Explorar catálogo" />
        <div className="card-grid">
          {['ponto-cruz', 'renda-de-bilro', 'croche'].map((id) => <TechniqueCard key={id} item={tecnicas.find((item) => item.id === id)} />)}
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHead title="Com quem você aprendeu seu primeiro ponto?" to="/contato" link="Compartilhe sua história" />
          <p className="section-intro">Uma peça guardada em casa ou a lembrança de quem ensinou a bordar, rendar ou crochetar pode ajudar a contar a história desses saberes em Sergipe.</p>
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
