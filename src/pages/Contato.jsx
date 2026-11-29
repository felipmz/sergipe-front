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
            <p><a href={'mailto:' + projeto.email}>{projeto.email}</a></p>
          </div>
        </div>
        <h2>Como contribuir</h2>
        <ul>
          <li>Conte qual técnica você conhece, onde aprendeu e com quem.</li>
          <li>Envie fotos de peças ou do trabalho em andamento, dizendo quem fez e quem fotografou.</li>
          <li>Indique bordadeiras, rendeiras e associações que gostariam de participar.</li>
          <li>Aponte erros ou informações que precisam ser corrigidas.</li>
        </ul>
        <h2>Antes de enviar</h2>
        <p>Só publicamos nomes, fotos e relatos com autorização de quem aparece neles. Você pode pedir a correção ou a retirada do seu conteúdo a qualquer momento pelo mesmo e-mail.</p>
        <Link to="/privacidade">Veja como tratamos seus dados (LGPD) <ArrowRight size={17} /></Link>
      </div>
    </Page>
  );
}
