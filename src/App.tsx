import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Batterie from './pages/Batterie';
import Enquete from './pages/Enquete';
import Corpus from './pages/Corpus';
import IA from './pages/IA';
import Demo from './pages/Demo';
import Auteure from './pages/Auteure';
import Participer from './pages/Participer';

type Page = 'accueil' | 'batterie' | 'enquete' | 'corpus' | 'ia' | 'demo' | 'auteure' | 'participer';
type Lang = 'fr' | 'ar';

export default function App() {
  const [page, setPage] = useState<Page>('accueil');
  const [lang, setLang] = useState<Lang>('fr');

  const navigate = (p: string) => {
    setPage(p as Page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLang = () => setLang(l => l === 'fr' ? 'ar' : 'fr');

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const renderPage = () => {
    switch (page) {
      case 'accueil': return <Home onNavigate={navigate} />;
      case 'batterie': return <Batterie onNavigate={navigate} />;
      case 'enquete': return <Enquete />;
      case 'corpus': return <Corpus />;
      case 'ia': return <IA onNavigate={navigate} />;
      case 'demo': return <Demo />;
      case 'auteure': return <Auteure onNavigate={navigate} />;
      case 'participer': return <Participer />;
      default: return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activePage={page} onNavigate={navigate} lang={lang} onToggleLang={toggleLang} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
