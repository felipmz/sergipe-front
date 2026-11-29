import React, { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { tecnicas } from '../data';
import Page from '../components/Page';
import TechniqueCard from '../components/TechniqueCard';

export default function Catalogo() {
  const [q, setQ] = useState('');
  const [tipo, setTipo] = useState('Todas');
  const [local, setLocal] = useState('Todos');
  const [filters, setFilters] = useState(false);

  const tipos = ['Todas', ...new Set(tecnicas.map((x) => x.tipo))];
  const locais = ['Todos', ...new Set(tecnicas.map((x) => x.local).filter(Boolean))];
  const filtered = tecnicas.filter(
    (x) =>
      (x.nome + ' ' + x.resumo + ' ' + x.local + ' ' + x.tipo).toLowerCase().includes(q.toLowerCase()) &&
      (tipo === 'Todas' || x.tipo === tipo) &&
      (local === 'Todos' || x.local === local),
  );

  return (
    <Page
      eyebrow="Acervo de técnicas"
      title="Catálogo de saberes"
      intro="Bordados, rendas e crochês de Sergipe. As fichas trazem informações de pesquisa documental, com as fontes indicadas em cada uma."
    >
      <section className="container section compact">
        <div className="search-bar">
          <Search size={21} />
          <input
            aria-label="Buscar no catálogo"
            placeholder="Buscar técnica, palavra ou lugar"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button className="filter-trigger" onClick={() => setFilters(!filters)} aria-expanded={filters}>
            <SlidersHorizontal size={18} /> Filtrar
          </button>
        </div>
        {filters && (
          <div className="filters">
            <label>
              Técnica
              <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
                {tipos.map((x) => <option key={x}>{x}</option>)}
              </select>
            </label>
            <label>
              Município
              <select value={local} onChange={(e) => setLocal(e.target.value)}>
                {locais.map((x) => <option key={x}>{x}</option>)}
              </select>
            </label>
            <button
              className="btn secondary"
              onClick={() => {
                setTipo('Todas');
                setLocal('Todos');
                setQ('');
              }}
            >
              Limpar filtros
            </button>
          </div>
        )}
        <p className="result-count" role="status">
          {filtered.length} {filtered.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}
        </p>
        {filtered.length ? (
          <div className="card-grid">
            {filtered.map((t) => <TechniqueCard key={t.id} item={t} />)}
          </div>
        ) : (
          <div className="empty">
            <h2>Nenhum resultado por aqui</h2>
            <p>Tente outro termo ou retire alguns filtros.</p>
            <button
              className="btn"
              onClick={() => {
                setQ('');
                setTipo('Todas');
                setLocal('Todos');
              }}
            >
              Limpar busca
            </button>
          </div>
        )}
      </section>
    </Page>
  );
}
