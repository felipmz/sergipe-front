import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projeto, equipe, fontes } from '../data';
import Page from '../components/Page';
import Placeholder from '../components/Placeholder';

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
  ['Tobias Barreto: cidade é considerada capital nacional dos bordados (Unit)', 'https://portal.unit.br/blog/noticias/tobias-barreto-cidade-e-considerada-capital-nacional-do-bordados'],
];

export default function Sobre() {
  return (
    <Page
      eyebrow="Quem somos"
      title="Um projeto feito à mão, como os saberes que ele conta"
      intro={`O ${projeto.nome} nasceu como trabalho da disciplina ${projeto.disciplina}, no ${projeto.instituicao}. Queremos aproximar as pessoas dos bordados, rendas e crochês de Sergipe e de quem os faz.`}
    >
      <div className="container about-layout">
        <nav className="about-index" aria-label="Nesta página">
          <strong>Nesta página</strong>
          {sections.map(([id, title]) => <a key={id} href={'#' + id}>{title}</a>)}
        </nav>
        <div className="prose about-prose">
          <section id="projeto">
            <h2>O projeto</h2>
            <p>Este é um projeto acadêmico, sem fins comerciais, desenvolvido por estudantes do {projeto.instituicao}, campus {projeto.campus}, em {projeto.periodo}, com orientação da professora {projeto.professora}.</p>
            <Placeholder label="Foto do IFS: aguardando registro da equipe" />
          </section>
          <section id="equipe">
            <h2>Quem é quem</h2>
            <ul className="team-list">
              {equipe.map((pessoa, i) => (
                <li key={i}>
                  <strong>{pessoa.nome}</strong>
                  <span>{pessoa.papel}</span>
                </li>
              ))}
            </ul>
          </section>
          <section id="objetivos">
            <h2>O que queremos fazer</h2>
            <p>Identificar e pesquisar manifestações do fazer manual em Sergipe, com destaque para o bordado, a renda e o crochê. Damos atenção especial ao interior do estado, como Divina Pastora, Tobias Barreto e Poço Redondo, e às pessoas que mantêm esses saberes vivos.</p>
            <p>Bordar, rendar e fazer crochê foram, por muito tempo, trabalhos de mulheres, aprendidos em casa e passados entre gerações. Queremos contar essas histórias com afeto e mostrar que esses saberes continuam atuais, inclusive para quem busca concentração e um tempo longe das telas.</p>
          </section>
          <section id="etica">
            <h2>Compromisso ético</h2>
            <p>O consentimento é específico, informado e pode ser retirado a qualquer momento. Não publicamos endereços pessoais, contatos privados ou saberes reservados sem autorização expressa.</p>
            <Link to="/privacidade">Leia os termos de privacidade (LGPD) <ArrowRight size={17} /></Link>
          </section>
          <section id="fontes">
            <h2>Fontes e referências</h2>
            <ul>
              {Object.values(fontes).map((fonte) => <li key={fonte}>{fonte}</li>)}
            </ul>
            <p>As fotos de licença livre vêm do Wikimedia Commons, com autor e licença indicados em cada legenda.</p>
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
