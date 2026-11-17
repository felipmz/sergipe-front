import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Page from '../components/Page';

const sections = [
  ['origem', 'Por que este projeto existe'],
  ['objetivos', 'O que queremos fazer'],
  ['metodologia', 'Como trabalhamos'],
  ['etica', 'Compromisso ético'],
  ['autoria', 'Autoria e agradecimentos'],
  ['fontes', 'Fontes e referências'],
  ['contato', 'Contribua e fale conosco'],
  ['licencas', 'Licenças e termos de uso'],
];

export default function Sobre() {
  return (
    <Page
      eyebrow="O projeto"
      title="Sobre o projeto"
      intro="Documentar é escutar com cuidado. Preservar é reconhecer que os saberes pertencem às pessoas e às comunidades que os mantêm vivos."
    >
      <div className="container about-layout">
        <nav className="about-index" aria-label="Nesta página">
          <strong>Nesta página</strong>
          {sections.map(([id, title]) => <a key={id} href={'#' + id}>{title}</a>)}
        </nav>
        <div className="prose about-prose">
          <section id="origem">
            <h2>Por que este projeto existe</h2>
            <p>De mão em mão é uma proposta editorial dedicada à memória e à continuidade dos saberes manuais em Sergipe. A motivação autoral definitiva será publicada após aprovação da responsável pelo projeto.</p>
          </section>
          <section id="objetivos">
            <h2>O que queremos fazer</h2>
            <p>Reunir informações verificadas sobre técnicas, trajetórias, lugares e transformações do fazer manual, valorizando as pessoas como protagonistas de suas próprias histórias.</p>
          </section>
          <section id="metodologia">
            <h2>Como trabalhamos</h2>
            <p>Pesquisa, escuta, registro, checagem e revisão com participantes precedem a publicação. Cada ficha deverá informar fontes, autoria, data de atualização e estado de verificação.</p>
          </section>
          <section id="etica">
            <h2>Compromisso ético</h2>
            <p>O consentimento é específico, informado e revogável. Não publicamos endereços pessoais, contatos privados, dados sensíveis ou saberes reservados sem autorização expressa. Solicitações de correção ou retirada devem ter prioridade editorial.</p>
            <Link to="/privacidade">Leia as diretrizes de privacidade <ArrowRight size={17} /></Link>
          </section>
          <section id="autoria">
            <h2>Autoria e agradecimentos</h2>
            <p>Créditos de autoria, orientação e colaboração serão incluídos após confirmação e autorização.</p>
          </section>
          <section id="fontes">
            <h2>Fontes e referências</h2>
            <p>As referências documentais e bibliográficas serão organizadas e vinculadas às respectivas publicações.</p>
          </section>
          <section id="contato">
            <h2>Contribua e fale conosco</h2>
            <p>Um canal de contato institucional será disponibilizado após definição do responsável pelo tratamento de mensagens. Nenhum formulário envia ou armazena dados neste protótipo.</p>
          </section>
          <section id="licencas">
            <h2>Licenças e termos de uso</h2>
            <p>As licenças serão atribuídas individualmente conforme os direitos de cada texto, fotografia, gravação e material cedido. O acervo não realiza vendas.</p>
          </section>
        </div>
      </div>
    </Page>
  );
}
