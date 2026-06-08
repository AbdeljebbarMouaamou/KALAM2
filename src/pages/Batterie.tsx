import { useEffect, useRef } from 'react';
import { Mic, Ear, Image, RefreshCw, AlignLeft, BookOpen, PenLine, MessageCircle, Brain, Wifi, CheckCircle, Clock, Target, Users } from 'lucide-react';
import { modules } from '../data';

interface BatterieProps {
  onNavigate: (page: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Mic: <Mic size={22} />,
  Ear: <Ear size={22} />,
  Image: <Image size={22} />,
  RefreshCw: <RefreshCw size={22} />,
  AlignLeft: <AlignLeft size={22} />,
  BookOpen: <BookOpen size={22} />,
  PenLine: <PenLine size={22} />,
  MessageCircle: <MessageCircle size={22} />,
  Brain: <Brain size={22} />,
  Wifi: <Wifi size={22} />,
};

const moduleColors = [
  '#028090', '#1a3a5c', '#E8A838', '#026d7a',
  '#16314e', '#4db6c1', '#E05A4E', '#d4962a',
  '#2c618b', '#015a64',
];

const timeline = [
  { year: '2022', title: 'Revue de littérature', desc: 'Analyse des batteries existantes et des ressources en TAL pour l\'arabe' },
  { year: '2023', title: 'Enquête professionnelle', desc: '60 orthophonistes, neurologues et chercheurs interrogés au Maroc' },
  { year: '2024', title: 'Conception du cadre', desc: 'Définition des 10 modules et des 7 niveaux d\'annotation' },
  { year: '2025', title: 'Corpus pilote', desc: 'Collecte et annotation d\'un corpus pilote en darija clinique' },
  { year: '2026', title: 'Validation & IA', desc: 'Validation clinique et intégration des outils de TAL' },
];

export default function Batterie({ onNavigate }: BatterieProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} style={{ backgroundColor: '#F0F7F9' }}>
      {/* Hero */}
      <section
        className="pt-32 pb-20 px-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a3a5c 0%, #028090 100%)' }}
      >
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-10 right-20 w-64 h-64 rounded-full border border-white" />
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full border border-white" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-white/20" style={{ color: '#E8A838', backgroundColor: 'rgba(232,168,56,0.1)' }}>
              Présentation
            </span>
            <h1 className="font-display font-bold text-white text-4xl md:text-5xl mb-6 leading-tight">
              La Batterie <span style={{ color: '#E8A838' }}>KALAM</span>
            </h1>
            <p className="text-white/75 text-lg leading-relaxed mb-8 max-w-2xl">
              KALAM est une batterie d'évaluation neurolinguistique conçue spécifiquement pour l'évaluation de l'aphasie chez les locuteurs arabophones marocains. Elle intègre les spécificités phonologiques, morphosyntaxiques et pragmatiques de la darija.
            </p>
            <div className="flex flex-wrap gap-8">
              {[
                { icon: <Target size={18} />, label: '10 modules', desc: 'Évaluation complète' },
                { icon: <Clock size={18} />, label: '30–45 min', desc: 'Durée recommandée' },
                { icon: <Users size={18} />, label: 'Adultes', desc: 'Population cible' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{item.label}</div>
                    <div className="text-xs text-white/60">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modules grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4" style={{ backgroundColor: 'rgba(2,128,144,0.1)', color: '#028090' }}>
              Structure
            </span>
            <h2 className="section-title">Les 10 modules d'évaluation</h2>
            <p className="section-subtitle mx-auto text-center">
              Chaque module explore une dimension spécifique du langage, couvrant toutes les composantes de la communication humaine.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {modules.map((mod, i) => (
              <div
                key={mod.id}
                className="module-card animate-on-scroll"
                style={{ transitionDelay: `${i * 60}ms`, borderLeftColor: moduleColors[i] }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-white flex-shrink-0"
                    style={{ backgroundColor: moduleColors[i] }}
                  >
                    {iconMap[mod.icon]}
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider mb-1 block" style={{ color: moduleColors[i] }}>
                      Module {mod.id}
                    </span>
                    <h3 className="font-display font-bold text-base leading-snug mb-2" style={{ color: '#1a3a5c' }}>
                      {mod.name}
                    </h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{mod.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Caractéristiques */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4" style={{ backgroundColor: 'rgba(2,128,144,0.1)', color: '#028090' }}>
                Spécificités
              </span>
              <h2 className="section-title">Adaptée à la réalité marocaine</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                KALAM prend en compte le profil linguistique unique des patients marocains : locuteurs plurilingues en darija, arabe standard, amazigh, français et/ou espagnol.
              </p>
              <ul className="space-y-3">
                {[
                  'Stimuli visuels et auditifs culturellement adaptés',
                  'Prise en compte du plurilinguisme marocain',
                  'Normes établies sur une population marocaine',
                  'Cotation qualitative et quantitative des erreurs',
                  'Compatible avec l\'annotation TAL',
                  'Profil graphique individuel du patient',
                ].map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
                    <CheckCircle size={16} className="flex-shrink-0" style={{ color: '#028090' }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: '7', label: 'Niveaux d\'annotation', color: '#028090' },
                { num: '10', label: 'Modules cliniques', color: '#1a3a5c' },
                { num: '60+', label: 'Professionnels consultés', color: '#E8A838' },
                { num: '95%', label: 'Validation professionnelle', color: '#E05A4E' },
              ].map(item => (
                <div key={item.label} className="rounded-xl p-6 text-white text-center" style={{ backgroundColor: item.color }}>
                  <div className="font-display font-bold text-3xl mb-1">{item.num}</div>
                  <div className="text-xs font-medium opacity-80">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F0F7F9' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4" style={{ backgroundColor: 'rgba(2,128,144,0.1)', color: '#028090' }}>
              Développement
            </span>
            <h2 className="section-title">Timeline du projet</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5" style={{ backgroundColor: '#028090', opacity: 0.2 }} />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div key={item.year} className={`relative flex items-start gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`hidden md:block w-1/2 ${i % 2 === 0 ? 'text-right pr-10' : 'pl-10'}`}>
                    <div className="font-display font-bold text-2xl" style={{ color: '#028090' }}>{item.year}</div>
                    <h3 className="font-bold text-lg" style={{ color: '#1a3a5c' }}>{item.title}</h3>
                    <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
                  </div>
                  <div className="relative z-10 w-16 h-8 flex items-center justify-center flex-shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2 md:top-1">
                    <div className="w-4 h-4 rounded-full border-2 border-white shadow-lg" style={{ backgroundColor: '#028090' }} />
                  </div>
                  {/* Mobile */}
                  <div className="md:hidden pl-4">
                    <div className="font-display font-bold text-xl" style={{ color: '#028090' }}>{item.year}</div>
                    <h3 className="font-bold text-base" style={{ color: '#1a3a5c' }}>{item.title}</h3>
                    <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
                  </div>
                  <div className="hidden md:block w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
