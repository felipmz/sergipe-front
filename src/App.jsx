import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import useReadingPreferences from './hooks/useReadingPreferences';
import Header from './components/Header';
import ReadingPanel from './components/ReadingPanel';
import MobileNav from './components/MobileNav';
import Footer from './components/Footer';
import AppRoutes from './AppRoutes';

export default function App() {
  const [menu, setMenu] = useState(false);
  const [reading, setReading] = useState(false);
  const preferences = useReadingPreferences();
  const { pathname } = useLocation();

  useEffect(() => {
    setMenu(false);
    setReading(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#conteudo">Pular para conteúdo</a>
      <Header
        menu={menu}
        reading={reading}
        onToggleMenu={() => setMenu(!menu)}
        onToggleReading={() => setReading(!reading)}
      />
      {reading && <ReadingPanel {...preferences} />}
      {menu && <MobileNav onNavigate={() => setMenu(false)} />}
      <main id="conteudo" tabIndex="-1">
        <AppRoutes />
      </main>
      <Footer />
    </>
  );
}
