import React from 'react';

export default function ReadingPanel({ size, setSize, contrast, setContrast, motion, setMotion }) {
  return (
    <section className="reading-panel" aria-label="Preferências de leitura">
      <div className="container">
        <h2>Opções de leitura</h2>
        <label htmlFor="size">Tamanho do texto</label>
        <select id="size" value={size} onChange={(e) => setSize(e.target.value)}>
          <option value="normal">Padrão</option>
          <option value="large">Grande</option>
          <option value="larger">Muito grande</option>
        </select>
        <label className="check">
          <input type="checkbox" checked={contrast} onChange={(e) => setContrast(e.target.checked)} /> Alto contraste
        </label>
        <label className="check">
          <input type="checkbox" checked={motion} onChange={(e) => setMotion(e.target.checked)} /> Reduzir movimento e texturas
        </label>
      </div>
    </section>
  );
}
