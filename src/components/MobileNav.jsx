import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import nav from '../nav';

export default function MobileNav({ onNavigate }) {
  return (
    <nav className="mobile-nav" aria-label="Menu móvel">
      {nav.map(([url, label]) => (
        <NavLink key={url} end={url === '/'} to={url} onClick={onNavigate}>
          {label}
          <ArrowRight size={19} />
        </NavLink>
      ))}
    </nav>
  );
}
