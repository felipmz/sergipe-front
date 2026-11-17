import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Accessibility, Menu, X } from 'lucide-react';
import nav from '../nav';

export default function Header({ menu, reading, onToggleMenu, onToggleReading }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="De mão em mão, início">
          <span className="brand-symbol" aria-hidden="true">✳</span>
          <span>
            de mão<br />
            <em>em mão</em>
            <small>Saberes de Sergipe</small>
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
