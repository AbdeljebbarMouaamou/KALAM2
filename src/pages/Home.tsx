import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, CheckCircle, AlertTriangle, Database, Globe } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

function useCountUp(target: number, duration = 1500, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress === 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, start]);
  return count;
}

function KpiCard({ label, value, suffix = '%', delay = 0, start }: { label: string; value: number; suffix?: string; delay?: number; start: boolean }) {
  const [active, setActive] = useState(false);
  const displayed = useCountUp(value, 1200, active);

  useEffect(() => {
    if (start) {
      const t = setTimeout(() => setActive(true), delay);
      return () => clearTimeout(t);
    }
  }, [start, delay]);

  return (
    <div className="kpi-card">
      <div className="text-4xl md:text-5xl font-display font-bold text-white mb-1">
        {suffix === '%' ? displayed.toFixed(displayed === Math.floor(displayed) ? 0 : 1) : displayed}
        <span className="text-2xl" style={{ color: '#E8A838' }}>{suffix}</span>
      </div>
      <div className="text-white/70 text-sm font-medium">{label}</div>
    </div>
  );
}

const problemCards = [
  {
    icon: <AlertTriangle size={24} />,
    title: "Outils inadaptés",
    desc: "Les batteries disponibles (Boston, WAB, BDAE) sont conçues pour l'anglais ou le français standard, ignorant les spécificités du darija.",
    color: "#E05A4E",
  },
  {
    icon: <Globe size={24} />,
    title: "Plurilinguisme complexe",
    desc: "Le Maroc est un espace multilingue (darija, arabe standard, amazigh, français, espagnol), ce qui complexifie toute évaluation monolingue.",
    color: "#E8A838",
  },
  {
    icon: <Database size={24} />,
    title: "Absence de corpus",
    desc: "Il n'existe aucun corpus annoté de la parole aphasique en darija, rendant impossible tout traitement automatique ou référencement normatif.",
    color: "#028090",
  },
  {
    icon: <CheckCircle size={24} />,
    title: "TAL absent",
    desc: "Le Traitement Automatique du Langage (TAL) pour la darija clinique reste embryonnaire, sans ressources adaptées à l'aphasiologie.",
    color: "#1a3a5c",
  },
];

export default function Home({ onNavigate }: HomeProps) {
  const kpiRef = useRef<HTMLDivElement>(null);
  const [kpiVisible, setKpiVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setKpiVisible(true); },
      { threshold: 0.3 }
    );
    if (kpiRef.current) observer.observe(kpiRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {/* Hero */}
      <section
        className="min-h-screen flex flex-col justify-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a3a5c 0%, #028090 60%, #026d7a 100%)' }}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-96 h-96 rounded-full border border-white" />
          <div className="absolute top-32 right-32 w-64 h-64 rounded-full border border-white" />
          <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full border border-white" />
          <div className="absolute -bottom-10 -left-10 w-80 h-80 rounded-full border border-white" />
        </div>
        {/* Arabic script decoration */}
        <div className="absolute top-1/2 right-8 transform -translate-y-1/2 text-white/5 font-display text-[180px] leading-none select-none pointer-events-none hidden xl:block" style={{ fontFamily: 'Georgia, serif' }}>
          كلام
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 border border-white/20" style={{ backgroundColor: 'rgba(232,168,56,0.15)', color: '#E8A838' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              Outil d'évaluation neurolinguistique — Arabe Marocain
            </div>

            <h1 className="font-display font-bold text-white mb-4 leading-tight" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
              BATTERIE{' '}
              <span style={{ color: '#E8A838' }}>KALAM</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-4 font-light leading-snug" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
              كلام
            </p>
            <p className="text-lg md:text-xl text-white/75 mb-10 leading-relaxed max-w-2xl">
              Vers une évaluation neurolinguistique de l'aphasie en arabe marocain
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="btn-secondary" onClick={() => onNavigate('batterie')}>
                Découvrir la batterie
                <ArrowRight size={18} />
              </button>
              <button onClick={() => onNavigate('enquete')} className="btn-gold">
                Voir les résultats de l'enquête
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 animate-bounce">
          <ChevronDown size={20} />
        </div>
      </section>

      {/* KPIs */}
      <section
        ref={kpiRef}
        className="py-16"
        style={{ background: 'linear-gradient(135deg, #1a3a5c 0%, #028090 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-white/60 text-sm uppercase tracking-widest mb-8">En chiffres</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <KpiCard label="Professionnels valident la nécessité" value={95} delay={0} start={kpiVisible} />
            <KpiCard label="Professionnels interrogés" value={60} suffix="" delay={200} start={kpiVisible} />
            <KpiCard label="Modules d'évaluation" value={10} suffix="" delay={400} start={kpiVisible} />
            <KpiCard label="Niveaux d'annotation linguistique" value={7} suffix="" delay={600} start={kpiVisible} />
          </div>
        </div>
      </section>

      {/* Problem section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F0F7F9' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4" style={{ backgroundColor: 'rgba(2,128,144,0.1)', color: '#028090' }}>
              Le Constat
            </span>
            <h2 className="section-title">Pourquoi KALAM est nécessaire ?</h2>
            <p className="section-subtitle mx-auto text-center">
              La darija, langue maternelle de la majorité des Marocains, reste absente des outils d'évaluation de l'aphasie disponibles au Maroc.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {problemCards.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 group"
                style={{ borderTop: `3px solid ${card.color}` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white transition-transform group-hover:scale-110"
                  style={{ backgroundColor: card.color }}
                >
                  {card.icon}
                </div>
                <h3 className="font-display font-bold text-lg mb-2" style={{ color: '#1a3a5c' }}>{card.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote section */}
      <section className="py-16 px-4" style={{ backgroundColor: 'white' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-6xl mb-6" style={{ color: '#028090', fontFamily: 'Georgia, serif', lineHeight: 1 }}>"</div>
          <blockquote className="font-display text-xl md:text-2xl font-medium leading-relaxed mb-6" style={{ color: '#1a3a5c' }}>
            La darija, langue maternelle de la majorité des Marocains, reste absente des outils d'évaluation de l'aphasie disponibles au Maroc.
          </blockquote>
          <cite className="text-sm font-semibold not-italic" style={{ color: '#028090' }}>
            Dr. Fatima MOUAAMOU — Batterie KALAM
          </cite>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4" style={{ background: 'linear-gradient(135deg, #028090, #1a3a5c)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
            Rejoignez le projet KALAM
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Orthophonistes, neurologues et chercheurs — votre expertise est essentielle à la validation de cet outil.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="btn-gold" onClick={() => onNavigate('participer')}>
              Participer à la validation
              <ArrowRight size={18} />
            </button>
            <button className="btn-secondary" onClick={() => onNavigate('demo')}>
              Essayer la démo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
