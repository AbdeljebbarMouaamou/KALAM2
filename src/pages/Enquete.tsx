import { useEffect, useRef, useState } from 'react';
import { surveyData } from '../data';

interface BarChartProps {
  data: { label: string; value: number; pct?: number }[];
  maxValue?: number;
  color?: string;
  unit?: string;
}

function useVisible(ref: React.RefObject<Element>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return visible;
}

function HorizontalBar({ label, value, max, color, animate, unit = '' }: { label: string; value: number; max: number; color: string; animate: boolean; unit?: string }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm font-bold" style={{ color }}>{value}{unit}</span>
      </div>
      <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            backgroundColor: color,
            width: animate ? `${(value / max) * 100}%` : '0%',
          }}
        />
      </div>
    </div>
  );
}

function PieDonut({ data, colors }: { data: { label: string; pct: number }[]; colors: string[] }) {
  const size = 200;
  const cx = 100;
  const cy = 100;
  const r = 70;
  const hole = 45;

  let cumulative = 0;
  const arcs = data.map((d, i) => {
    const startAngle = (cumulative / 100) * 360 - 90;
    cumulative += d.pct;
    const endAngle = (cumulative / 100) * 360 - 90;
    const start = polarToCartesian(cx, cy, r, endAngle);
    const end = polarToCartesian(cx, cy, r, startAngle);
    const holeStart = polarToCartesian(cx, cy, hole, endAngle);
    const holeEnd = polarToCartesian(cx, cy, hole, startAngle);
    const largeArc = d.pct > 50 ? 1 : 0;
    const path = `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} L ${holeEnd.x} ${holeEnd.y} A ${hole} ${hole} 0 ${largeArc} 1 ${holeStart.x} ${holeStart.y} Z`;
    return { path, color: colors[i], label: d.label, pct: d.pct };
  });

  return (
    <div className="flex flex-col items-center gap-6">
      <svg viewBox={`0 0 ${size} ${size}`} className="w-44 h-44">
        {arcs.map((arc, i) => (
          <path key={i} d={arc.path} fill={arc.color} />
        ))}
      </svg>
      <div className="grid grid-cols-2 gap-x-6 gap-y-2">
        {arcs.map((arc, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ backgroundColor: arc.color }} />
            <span className="text-xs text-gray-600">{arc.label} ({arc.pct}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function polarToCartesian(cx: number, cy: number, r: number, angle: number) {
  const rad = (angle * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function KPIGauge({ label, pct, color }: { label: string; pct: number; color: string }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useVisible(ref as React.RefObject<Element>);

  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setWidth(pct), 100);
      return () => clearTimeout(t);
    }
  }, [visible, pct]);

  return (
    <div ref={ref} className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <p className="text-sm font-medium text-gray-600 max-w-[180px] leading-snug">{label}</p>
        <span className="font-display font-bold text-2xl" style={{ color }}>{pct}%</span>
      </div>
      <div className="h-3 rounded-full bg-gray-100 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ backgroundColor: color, width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default function Enquete() {
  const barRef = useRef<HTMLDivElement>(null);
  const defiRef = useRef<HTMLDivElement>(null);
  const dureeRef = useRef<HTMLDivElement>(null);
  const barVisible = useVisible(barRef as React.RefObject<Element>);
  const defiVisible = useVisible(defiRef as React.RefObject<Element>);
  const dureeVisible = useVisible(dureeRef as React.RefObject<Element>);

  const profColors = ['#028090', '#1a3a5c', '#E8A838', '#E05A4E', '#4db6c1'];
  const defiColors = ['#028090', '#1a3a5c', '#E8A838', '#cbd5e1'];

  return (
    <div style={{ backgroundColor: '#F0F7F9' }}>
      {/* Header */}
      <section
        className="pt-32 pb-16 px-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a3a5c 0%, #028090 100%)' }}
      >
        <div className="max-w-7xl mx-auto relative z-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-white/20" style={{ color: '#E8A838', backgroundColor: 'rgba(232,168,56,0.1)' }}>
            Données empiriques
          </span>
          <h1 className="font-display font-bold text-white text-4xl md:text-5xl mb-4">
            Résultats de l'enquête
          </h1>
          <p className="text-white/70 text-lg max-w-2xl">
            60 professionnels de santé marocains interrogés entre 2023 et 2024 — orthophonistes, neurologues, neuropsychologues et chercheurs.
          </p>
        </div>
      </section>

      {/* KPI Gauges */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-title">Indicateurs clés</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <KPIGauge label="Professionnels validant la nécessité de KALAM" pct={95} color="#028090" />
            <KPIGauge label="Professionnels signalant des difficultés avec les outils actuels" pct={73.3} color="#E05A4E" />
            <KPIGauge label="Prêts à participer à la validation clinique" pct={93.3} color="#1a3a5c" />
            <KPIGauge label="Intérêt pour une formation spécialisée" pct={88.3} color="#E8A838" />
          </div>
        </div>
      </section>

      {/* Profil des répondants */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4" style={{ backgroundColor: 'rgba(2,128,144,0.1)', color: '#028090' }}>
                Profil
              </span>
              <h2 className="section-title">Répartition par profession</h2>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                L'échantillon est dominé par les orthophonistes, reflétant leur rôle central dans la prise en charge de l'aphasie au Maroc.
              </p>
              <div ref={barRef} className="space-y-1">
                {surveyData.professions.map((p, i) => (
                  <HorizontalBar
                    key={p.name}
                    label={p.name}
                    value={p.pct}
                    max={100}
                    color={profColors[i]}
                    animate={barVisible}
                    unit="%"
                  />
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              <PieDonut
                data={surveyData.professions.map(p => ({ label: p.name, pct: p.pct }))}
                colors={profColors}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Défi linguistique */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F0F7F9' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center order-2 lg:order-1">
              <PieDonut
                data={surveyData.defiLinguistique.map(d => ({ label: d.label, pct: d.pct }))}
                colors={defiColors}
              />
            </div>
            <div className="order-1 lg:order-2">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4" style={{ backgroundColor: 'rgba(232,168,56,0.1)', color: '#E8A838' }}>
                Défi linguistique
              </span>
              <h2 className="section-title">Difficulté liée à la darija</h2>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                81,7% des professionnels rapportent que la langue représente un défi "beaucoup" ou "moyennement" important dans leur pratique clinique.
              </p>
              <div ref={defiRef} className="space-y-1">
                {surveyData.defiLinguistique.map((d, i) => (
                  <HorizontalBar
                    key={d.label}
                    label={d.label}
                    value={d.pct}
                    max={100}
                    color={defiColors[i]}
                    animate={defiVisible}
                    unit="%"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Durée */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4" style={{ backgroundColor: 'rgba(2,128,144,0.1)', color: '#028090' }}>
              Praticité
            </span>
            <h2 className="section-title">Durée de passation acceptable</h2>
          </div>
          <div ref={dureeRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {surveyData.duree.map((d, i) => {
              const max = Math.max(...surveyData.duree.map(x => x.value));
              const barW = dureeVisible ? `${(d.value / max) * 100}%` : '0%';
              return (
                <div key={d.label} className="bg-gray-50 rounded-xl p-5 text-center border border-gray-100">
                  <div className="font-display font-bold text-3xl mb-1" style={{ color: '#028090' }}>{d.value}</div>
                  <div className="text-xs text-gray-500 mb-3">répondants</div>
                  <div className="h-1.5 rounded-full bg-gray-200 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ backgroundColor: '#028090', width: barW }} />
                  </div>
                  <div className="text-sm font-semibold mt-3" style={{ color: '#1a3a5c' }}>{d.label}</div>
                </div>
              );
            })}
          </div>
          <p className="text-center text-sm text-gray-500 mt-6">
            71,7% des professionnels estiment qu'une durée de 20 à 45 minutes est acceptable.
          </p>
        </div>
      </section>

      {/* Validation & Formation */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F0F7F9' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-title">Validation et formation</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {surveyData.validation.map((item, i) => (
              <div key={item.label} className="bg-white rounded-xl p-6 shadow-sm text-center">
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#f1f5f9" strokeWidth="10" />
                    <circle
                      cx="50" cy="50" r="40" fill="none"
                      stroke={['#028090', '#1a3a5c', '#E05A4E'][i]}
                      strokeWidth="10"
                      strokeDasharray={`${(item.pct / 100) * 251.3} 251.3`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display font-bold text-lg" style={{ color: ['#028090', '#1a3a5c', '#E05A4E'][i] }}>
                      {item.pct}%
                    </span>
                  </div>
                </div>
                <p className="text-sm font-medium text-gray-700 text-center">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
