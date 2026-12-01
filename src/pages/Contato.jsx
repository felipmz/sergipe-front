import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { projeto } from '../data';
import Page from '../components/Page';

export default function Contato() {
  return (
    <Page
      eyebrow="Fale conosco"
      title="Contribua com o site"
      intro="Você borda, renda ou faz crochê? Tem fotos ou lembranças de alguém da família que fazia? Queremos conhecer a sua história."
    >
      <div className="container narrow prose bottom-space">
        <div className="contact-box">
          <Mail size={28} />
          <div>
            <strong>E-mail da equipe</strong>
            <p>
              <a className="email-address" href={projeto.gmailUrl} target="_blank" rel="noopener noreferrer">{projeto.email}</a>
            </p>
            <a className="email-client-link" href={'mailto:' + projeto.email}>Usar aplicativo de e-mail</a>
          </div>
        </div>
        <h2>Como contribuir</h2>
        <ul>
          <li>Conte qual técnica você conhece, onde aprendeu e com quem.</li>
          <li>Envie fotos de peças ou do trabalho em andamento. Se souber, diga quem fez a peça, quem fotografou e como essas pessoas gostariam de aparecer nos créditos.</li>
          <li>Convide bordadeiras, rendeiras, crocheteiras e associações a entrar em contato.</li>
          <li>Aponte erros ou informações que precisam ser corrigidas.</li>
        </ul>
        <h2>Antes de enviar</h2>
        <p>Se quiser contribuir com fotos ou relatos de outras pessoas, pergunte primeiro se elas concordam. A equipe confirma a autorização para publicar com quem produziu os materiais e com quem aparece neles.</p>
        <Link to="/privacidade">Veja como tratamos seus dados (LGPD) <ArrowRight size={17} /></Link>
      </div>
    </Page>
  );
}
