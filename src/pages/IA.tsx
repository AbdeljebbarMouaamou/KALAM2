import { Mic2, Tag, BarChart2, TrendingUp, AlertTriangle, ArrowRight, ChevronRight } from 'lucide-react';

interface IAProps {
  onNavigate: (page: string) => void;
}

const aiFeatures = [
  {
    icon: <Mic2 size={28} />,
    title: 'Transcription automatique',
    color: '#028090',
    desc: 'Conversion speech-to-text adaptée à la darija clinique. Les modèles sont fine-tunés sur le dialecte marocain pour tenir compte de ses spécificités phonologiques et de l\'environnement bruité des consultations.',
    tech: ['Whisper (fine-tuned)', 'Wav2Vec2-Darija', 'Alignement forcé'],
  },
  {
    icon: <Tag size={28} />,
    title: 'Classification des erreurs',
    color: '#1a3a5c',
    desc: 'Identification automatique des types d\'erreurs aphasiques selon les 7 niveaux d\'annotation KALAM. Les modèles de NLP étiquettent les paraphasies, néologismes, circonlocutions et anomalies syntaxiques.',
    tech: ['CamemBERT-Arab', 'Seq2Seq labeling', 'NER clinique'],
  },
  {
    icon: <BarChart2 size={28} />,
    title: 'Profil visuel clinique',
    color: '#E8A838',
    desc: 'Génération automatique d\'un profil graphique radar multi-dimensionnel, permettant une visualisation instantanée du tableau aphasique du patient et de son évolution dans le temps.',
    tech: ['Radar chart', 'Comparaison normative', 'Export PDF'],
  },
  {
    icon: <TrendingUp size={28} />,
    title: 'Suivi longitudinal',
    color: '#E05A4E',
    desc: 'Analyse de l\'évolution du profil langagier au cours de la rééducation. Détection automatique des progrès, des plateaux et des régressions pour adapter la prise en charge.',
    tech: ['Time-series analysis', 'Alertes cliniques', 'Dashboard dédié'],
  },
];

const flowSteps = [
  { label: 'Patient', sub: 'Locuteur darija aphasique', color: '#1a3a5c', icon: '👤' },
  { label: 'Batterie KALAM', sub: '10 modules d\'évaluation', color: '#028090', icon: '📋' },
  { label: 'Corpus annoté', sub: '7 niveaux linguistiques', color: '#E8A838', icon: '🗄️' },
  { label: 'Modèles IA / TAL', sub: 'NLP + classification', color: '#E05A4E', icon: '🤖' },
  { label: 'Profil clinique', sub: 'Rapport + suivi', color: '#4db6c1', icon: '📊' },
];

export default function IA({ onNavigate }: IAProps) {
  return (
    <div style={{ backgroundColor: '#F0F7F9' }}>
      {/* Header */}
      <section
        className="pt-32 pb-16 px-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a3a5c 0%, #028090 100%)' }}
      >
        <div className="max-w-7xl mx-auto relative z-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-white/20" style={{ color: '#E8A838', backgroundColor: 'rgba(232,168,56,0.1)' }}>
            Technologie
          </span>
          <h1 className="font-display font-bold text-white text-4xl md:text-5xl mb-4">
            IA Clinique
          </h1>
          <p className="text-white/70 text-lg max-w-2xl">
            Intégration du Traitement Automatique du Langage (TAL) pour objectiver, annoter et suivre les profils langagiers des patients aphasiques.
          </p>
        </div>
      </section>

      {/* Ethical warning */}
      <section className="px-4 sm:px-6 lg:px-8 -mt-1">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-xl p-5 border-l-4 flex items-start gap-4" style={{ backgroundColor: 'rgba(224,90,78,0.08)', borderLeftColor: '#E05A4E' }}>
            <AlertTriangle size={20} className="flex-shrink-0 mt-0.5" style={{ color: '#E05A4E' }} />
            <div>
              <p className="font-semibold text-sm mb-1" style={{ color: '#E05A4E' }}>Avertissement éthique important</p>
              <p className="text-sm leading-relaxed text-gray-700">
                "L'intelligence artificielle ne doit pas être conçue comme un substitut au jugement clinique, mais comme un outil d'aide à l'objectivation, à l'annotation et au suivi des profils langagiers." — Dr. Fatima MOUAAMOU
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Flux clinique */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white mt-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4" style={{ backgroundColor: 'rgba(2,128,144,0.1)', color: '#028090' }}>
              Flux de traitement
            </span>
            <h2 className="section-title">Du patient au profil clinique</h2>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-0">
            {flowSteps.map((step, i) => (
              <div key={step.label} className="flex flex-col md:flex-row items-center gap-2 md:gap-0">
                <div className="flex flex-col items-center text-center w-36">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-3 shadow-lg"
                    style={{ backgroundColor: step.color }}
                  >
                    <span>{step.icon}</span>
                  </div>
                  <div className="font-semibold text-sm leading-snug mb-1" style={{ color: step.color }}>{step.label}</div>
                  <div className="text-xs text-gray-500">{step.sub}</div>
                </div>
                {i < flowSteps.length - 1 && (
                  <ChevronRight
                    size={20}
                    className="text-gray-300 flex-shrink-0 hidden md:block mx-1"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F0F7F9' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4" style={{ backgroundColor: 'rgba(2,128,144,0.1)', color: '#028090' }}>
              Fonctionnalités
            </span>
            <h2 className="section-title">4 apports de l'IA à KALAM</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {aiFeatures.map((feat) => (
              <div key={feat.title} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 group">
                <div className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-white flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: feat.color }}
                  >
                    {feat.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-xl mb-3" style={{ color: '#1a3a5c' }}>{feat.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{feat.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {feat.tech.map(t => (
                        <span key={t} className="text-xs font-mono font-semibold px-2 py-1 rounded" style={{ backgroundColor: `${feat.color}10`, color: feat.color }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-5xl mb-4 font-serif" style={{ color: '#028090' }}>"</div>
          <blockquote className="font-display text-xl md:text-2xl font-medium leading-relaxed mb-6" style={{ color: '#1a3a5c' }}>
            L'intelligence artificielle ne doit pas être conçue comme un substitut au jugement clinique, mais comme un outil d'aide à l'objectivation, à l'annotation et au suivi des profils langagiers.
          </blockquote>
          <cite className="text-sm font-semibold not-italic" style={{ color: '#028090' }}>
            Dr. Fatima MOUAAMOU — Batterie KALAM
          </cite>
        </div>
      </section>

      {/* CTA to demo */}
      <section className="py-16 px-4" style={{ background: 'linear-gradient(135deg, #028090, #1a3a5c)' }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display font-bold text-3xl text-white mb-4">Essayez la démo interactive</h2>
          <p className="text-white/70 mb-8">Expérimentez une épreuve de dénomination simulée avec retour immédiat sur le type d'erreur.</p>
          <button
            onClick={() => onNavigate('demo')}
            className="btn-gold"
          >
            Lancer la démo
            <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
}
