import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Accessibility, Menu, X } from 'lucide-react';
import nav from '../nav';

export default function Header({ menu, reading, onToggleMenu, onToggleReading }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="De ponto em ponto, início">
          <svg className="brand-symbol" viewBox="0 0 64 64" aria-hidden="true">
            <path d="M5 52 C 13 32, 25 60, 33 42 S 42 26, 39 21" fill="none" stroke="var(--brand-thread)" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 6" />
            <line x1="35" y1="30" x2="59" y2="6" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
            <ellipse cx="40" cy="25" rx="2.4" ry="5" transform="rotate(45 40 25)" fill="var(--nav-background)" />
          </svg>
          <span>
            de ponto<br />
            <em>em ponto</em>
            <small>Saberes têxteis de Sergipe</small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {nav.map(([url, label]) => (
            <NavLink key={url} end={url === '/'} to={url}>{label}</NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button"
            onClick={onToggleReading}
            aria-label="Opções de leitura"
            aria-expanded={reading}
          >
            <Accessibility size={22} />
          </button>
          <button
            className="icon-button mobile-only"
            onClick={onToggleMenu}
            aria-label={menu ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menu}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
