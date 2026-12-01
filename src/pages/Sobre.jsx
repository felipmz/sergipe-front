import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projeto, equipe, fontes, fotos } from '../data';
import Page from '../components/Page';
import Photo from '../components/Photo';

const sections = [
  ['projeto', 'O projeto'],
  ['equipe', 'Quem é quem'],
  ['objetivos', 'O que queremos fazer'],
  ['etica', 'Compromisso ético'],
  ['fontes', 'Fontes e referências'],
  ['inspiracoes', 'Sites de referência'],
];

const inspiracoes = [
  ['CRAB — Centro Sebrae de Referência do Artesanato Brasileiro', 'https://crab.sebrae.com.br/home'],
  ['Iphan — Instituto do Patrimônio Histórico e Artístico Nacional', 'https://www.gov.br/iphan'],
  ['Iphan em Sergipe', 'https://www.gov.br/iphan/pt-br/superintendencias/sergipe'],
  ['Artesol — Artesanato Solidário', 'https://redeartesol.org.br/'],
  ['Universidade Tiradentes — A tradição do bordado em Tobias Barreto', 'https://portal.unit.br/blog/noticias/tobias-barreto-cidade-e-considerada-capital-nacional-do-bordado/'],
];

export default function Sobre() {
  return (
    <Page
      eyebrow="Quem somos"
      title="Quem faz o De ponto em ponto"
      intro={`O ${projeto.nome} é um projeto acadêmico do ${projeto.instituicao}. Queremos aproximar o público das artesãs e dos saberes que elas compartilham.`}
    >
      <div className="container about-layout">
        <nav className="about-index" aria-label="Nesta página">
          <strong>Nesta página</strong>
          {sections.map(([id, title]) => <a key={id} href={'#' + id}>{title}</a>)}
        </nav>
        <div className="prose about-prose">
          <section id="projeto">
            <h2>O projeto</h2>
            <p>O site reúne pesquisa documental sobre técnicas têxteis em Sergipe e apresenta exemplos de como elas são praticadas no interior do estado.</p>
            <dl className="project-details">
              <div><dt>Campus</dt><dd>{projeto.campus}</dd></div>
              <div><dt>Curso</dt><dd>{projeto.curso}</dd></div>
              <div><dt>Disciplina</dt><dd>{projeto.disciplina}</dd></div>
              <div><dt>Professora orientadora</dt><dd>{projeto.professora}</dd></div>
              {projeto.periodo && <div><dt>Período</dt><dd>{projeto.periodo}</dd></div>}
            </dl>
            {fotos.ifs && <Photo id="ifs" />}
          </section>
          <section id="equipe">
            <h2>Quem é quem</h2>
            <ul className="team-list">
              {equipe.map((pessoa) => (
                <li key={pessoa.nome}>
                  {pessoa.foto && (
                    <img
                      className="team-portrait"
                      src={pessoa.foto}
                      alt=""
                      width="88"
                      height="88"
                      loading="lazy"
                      style={{ objectPosition: pessoa.enquadramento }}
                    />
                  )}
                  <div>
                    <strong>{pessoa.nome}</strong>
                    {pessoa.papel && <div>{pessoa.papel}</div>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section id="objetivos">
            <h2>O que queremos fazer</h2>
            <p>Nosso objetivo é identificar, pesquisar e divulgar técnicas de bordado, renda e crochê presentes em Sergipe, com atenção ao interior. O catálogo reúne referências sobre essas técnicas e registros fotográficos de peças do acervo.</p>
          </section>
          <section id="etica">
            <h2>Compromisso ético</h2>
            <p>Antes de publicar fotos, relatos ou gravações, a equipe confirma com cada participante o que pode aparecer no site. A pessoa pode retirar essa autorização a qualquer momento.</p>
            <Link to="/privacidade">Leia os termos de privacidade (LGPD) <ArrowRight size={17} /></Link>
          </section>
          <section id="fontes">
            <h2>Fontes e referências</h2>
            <ul>
              {Object.values(fontes).map((fonte) => <li key={fonte}>{fonte}</li>)}
            </ul>
            <p>As legendas do acervo indicam a autoria das fotos e, quando aplicável, sua licença. Os retratos do “Quem somos” foram enviados pela equipe.</p>
          </section>
          <section id="inspiracoes">
            <h2>Sites de referência</h2>
            <ul>
              {inspiracoes.map(([nome, url]) => (
                <li key={url}><a href={url} target="_blank" rel="noreferrer">{nome}</a></li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </Page>
  );
}
