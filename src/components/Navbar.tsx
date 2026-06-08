import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

interface NavProps {
  activePage: string;
  onNavigate: (page: string) => void;
  lang: 'fr' | 'ar';
  onToggleLang: () => void;
}

const navItems = [
  { id: 'accueil', label: 'Accueil', labelAr: 'الرئيسية' },
  { id: 'batterie', label: 'La Batterie', labelAr: 'البطارية' },
  { id: 'enquete', label: 'Enquête', labelAr: 'الاستطلاع' },
  { id: 'corpus', label: 'Corpus & Annotation', labelAr: 'المدونة' },
  { id: 'ia', label: 'IA Clinique', labelAr: 'الذكاء الاصطناعي' },
  { id: 'demo', label: 'Démo', labelAr: 'تجريب' },
  { id: 'auteure', label: 'Auteure', labelAr: 'المؤلفة' },
  { id: 'participer', label: 'Participer', labelAr: 'المشاركة' },
];

export default function Navbar({ activePage, onNavigate, lang, onToggleLang }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: string) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-navy-500 shadow-lg'
          : activePage === 'accueil'
          ? 'bg-transparent'
          : 'bg-navy-500 shadow-lg'
      }`}
      style={{ backgroundColor: scrolled || menuOpen || activePage !== 'accueil' ? '#1a3a5c' : undefined }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => handleNav('accueil')}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-lg flex items-center justify-center font-display font-bold text-white text-lg" style={{ background: 'linear-gradient(135deg, #028090, #E8A838)' }}>
              K
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-display font-bold text-base tracking-wide">KALAM</span>
              <span className="text-xs" style={{ color: '#E8A838', fontFamily: 'Georgia, serif' }}>كلام</span>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`nav-link px-3 py-2 rounded text-sm font-medium transition-colors ${
                  activePage === item.id ? 'text-gold-400' : 'text-white/80 hover:text-white'
                }`}
                style={{ color: activePage === item.id ? '#E8A838' : undefined }}
              >
                {lang === 'ar' ? item.labelAr : item.label}
              </button>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={onToggleLang}
              className="hidden sm:flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full border border-white/30 text-white/80 hover:text-white hover:border-white/60 transition-all"
            >
              {lang === 'fr' ? 'العربية' : 'Français'}
            </button>
            <button
              onClick={() => handleNav('participer')}
              className="hidden sm:block text-sm font-semibold px-4 py-2 rounded-lg text-navy-500 transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: '#E8A838', color: '#1a3a5c' }}
            >
              {lang === 'ar' ? 'شارك' : 'Participer'}
            </button>
            <button
              className="lg:hidden text-white p-1"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden pb-4 border-t border-white/10 mt-2">
            <div className="flex flex-col gap-1 pt-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activePage === item.id
                      ? 'text-white'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                  style={activePage === item.id ? { backgroundColor: '#028090', color: 'white' } : undefined}
                >
                  {lang === 'ar' ? item.labelAr : item.label}
                </button>
              ))}
              <div className="flex items-center gap-2 px-4 pt-2">
                <button
                  onClick={onToggleLang}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full border border-white/30 text-white/80"
                >
                  {lang === 'fr' ? 'العربية' : 'Français'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
