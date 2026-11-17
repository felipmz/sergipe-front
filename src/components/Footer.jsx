import React from 'react';
import { Link } from 'react-router-dom';
import nav from '../nav';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-logo">de mão em mão</div>
          <p>Um espaço para escutar, conhecer e preservar os saberes manuais de Sergipe.</p>
          <p className="muted-light">Protótipo editorial. Pessoas, relatos e mídias reais dependem de consentimento e verificação.</p>
        </div>
        <div>
          <h3>Explore</h3>
          {nav.slice(1).map(([url, label]) => (
            <Link key={url} to={url}>{label}</Link>
          ))}
        </div>
        <div>
          <h3>Transparência</h3>
          <Link to="/privacidade">Privacidade e sigilo</Link>
          <Link to="/acessibilidade">Acessibilidade</Link>
          <Link to="/sobre#etica">Compromisso ético</Link>
          <p>Sem publicidade comportamental e sem cadastro público.</p>
        </div>
      </div>
      <div className="container footer-bottom">
        © {new Date().getFullYear()} De mão em mão · Acervo cultural demonstrativo
      </div>
    </footer>
  );
}
