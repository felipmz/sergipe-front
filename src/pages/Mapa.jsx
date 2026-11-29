import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, MapPin } from 'lucide-react';
import { tecnicas } from '../data';
import Page from '../components/Page';

export default function Mapa() {
  const [selected, setSelected] = useState('Todos');
  const comLocal = tecnicas.filter((t) => t.local);
  const locais = [...new Set(comLocal.map((t) => t.local))];
  const list = comLocal.filter((t) => selected === 'Todos' || t.local === selected);

  return (
    <Page
      eyebrow="Territórios e memórias"
      title="Mapa dos saberes"
      intro="Explore as localidades por município. Este protótipo utiliza uma visualização editorial, sem coordenadas de residências ou endereços particulares."
    >
      <section className="container section compact">
        <div className="map-layout">
          <div className="map-panel">
            <div
              className="map-art"
              role="img"
              aria-label="Ilustração abstrata do território; use a lista de municípios para explorar"
            >
              <div className="map-shape" />
              <span className="map-water">SERGIPE</span>
            </div>
            <div className="map-disclaimer"><Info size={17} /> Mapa esquemático, não georreferenciado</div>
          </div>
          <div className="map-sidebar">
            <h2>Escolha um município</h2>
            <label htmlFor="municipio">Município</label>
            <select id="municipio" value={selected} onChange={(e) => setSelected(e.target.value)}>
              <option>Todos</option>
              {locais.map((x) => <option key={x}>{x}</option>)}
            </select>
            <p className="result-count" role="status">{list.length} {list.length === 1 ? 'registro' : 'registros'}</p>
            <div className="location-list">
              {list.map((t) => (
                <Link key={t.id} to={'/catalogo/' + t.id}>
                  <MapPin size={19} />
                  <span>
                    <strong>{t.local}</strong>
                    <small>{t.nome}</small>
                  </span>
                  <ArrowRight size={17} />
                </Link>
              ))}
            </div>
          </div>
        </div>
        <p className="note">Na versão integrada, o mapa deverá apresentar somente dados geográficos autorizados, com alternativa completa em lista e navegação por teclado.</p>
      </section>
    </Page>
  );
}
