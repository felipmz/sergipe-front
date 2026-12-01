import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Page from './components/Page';
import Home from './pages/Home';
import Catalogo from './pages/Catalogo';
import Tecnica from './pages/Tecnica';
import Vozes from './pages/Vozes';
import Pessoa from './pages/Pessoa';
import Mapa from './pages/Mapa';
import Fazer from './pages/Fazer';
import Artigo from './pages/Artigo';
import Sobre from './pages/Sobre';
import Privacidade from './pages/Privacidade';
import Contato from './pages/Contato';
import Acessibilidade from './pages/Acessibilidade';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/catalogo" element={<Catalogo />} />
      <Route path="/catalogo/:id" element={<Tecnica />} />
      <Route path="/vozes" element={<Vozes />} />
      <Route path="/vozes/:id" element={<Pessoa />} />
      <Route path="/mapa" element={<Mapa />} />
      <Route path="/o-fazer-no-presente" element={<Fazer />} />
      <Route path="/artigos/:id" element={<Artigo />} />
      <Route path="/sobre" element={<Sobre />} />
      <Route path="/contato" element={<Contato />} />
      <Route path="/privacidade" element={<Privacidade />} />
      <Route path="/acessibilidade" element={<Acessibilidade />} />
      <Route path="*" element={
        <Page title="Página não encontrada" intro="Este caminho não está disponível.">
          <Link className="btn" to="/">Voltar ao início <ArrowRight size={17} /></Link>
        </Page>
      } />
    </Routes>
  );
}
