import React from 'react';
import { Link, useLocation } from 'react-router-dom';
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
  const path = useLocation().pathname;

  if (path === '/') return <Home />;
  if (path === '/catalogo') return <Catalogo />;
  if (path.startsWith('/catalogo/')) return <Tecnica />;
  if (path === '/vozes') return <Vozes />;
  if (path.startsWith('/vozes/')) return <Pessoa />;
  if (path === '/mapa') return <Mapa />;
  if (path === '/o-fazer-no-presente') return <Fazer />;
  if (path.startsWith('/artigos/')) return <Artigo />;
  if (path === '/sobre') return <Sobre />;
  if (path === '/contato') return <Contato />;
  if (path === '/privacidade') return <Privacidade />;
  if (path === '/acessibilidade') return <Acessibilidade />;

  return (
    <Page title="Página não encontrada" intro="Este caminho não está disponível.">
      <Link className="btn" to="/">Voltar ao início <ArrowRight size={17} /></Link>
    </Page>
  );
}
