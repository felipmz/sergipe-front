import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { pessoas } from '../data';
import Page from '../components/Page';
import PersonCard from '../components/PersonCard';

export default function Vozes() {
  const [q, setQ] = useState('');
  const filtered = pessoas.filter((p) =>
    (p.nome + ' ' + p.local + ' ' + p.tecnica).toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <Page
      eyebrow="Pessoas e memórias"
      title="Vozes de quem faz"
      intro="A escuta está no centro do acervo. Perfis reais só serão publicados mediante consentimento informado."
    >
      <section className="container section compact">
        <div className="search-bar">
          <Search />
          <input
            aria-label="Buscar perfis"
            placeholder="Buscar por técnica ou município"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <p className="result-count" role="status">{filtered.length} perfis demonstrativos</p>
        <div className="card-grid">
          {filtered.map((p) => <PersonCard key={p.id} item={p} />)}
        </div>
      </section>
    </Page>
  );
}
