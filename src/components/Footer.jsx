import React from 'react';
import { Link } from 'react-router-dom';
import { projeto } from '../data';
import nav from '../nav';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-logo">de ponto em ponto</div>
          <p>{projeto.slogan}. Bordados, rendas e crochês que contam a história de Sergipe.</p>
          <p className="muted-light">Projeto acadêmico do {projeto.instituicao}.</p>
        </div>
        <div>
          <h3>Explore</h3>
          {nav.slice(1).map(([url, label]) => (
            <Link key={url} to={url}>{label}</Link>
          ))}
        </div>
        <div>
          <h3>Fale conosco</h3>
          {projeto.email ? <a href={'mailto:' + projeto.email}>{projeto.email}</a>
            : <Link to="/contato">Como contribuir</Link>}
          <Link to="/privacidade">Privacidade e LGPD</Link>
          <Link to="/acessibilidade">Acessibilidade</Link>
          <p>Sem publicidade e sem cadastro.</p>
        </div>
      </div>
      <div className="container footer-bottom">
        © {new Date().getFullYear()} De ponto em ponto · {projeto.instituicao}
      </div>
    </footer>
  );
}
