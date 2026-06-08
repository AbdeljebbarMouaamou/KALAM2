import { useState } from 'react';

const annotationLevels = [
  {
    level: 1,
    name: 'Phonologique',
    abbr: 'PHON',
    color: '#028090',
    bg: 'rgba(2,128,144,0.1)',
    desc: 'Erreurs de substitution, omission ou addition de phonèmes',
    example: 'كْتاب → تْكاب',
    note: 'Métathèse consonantique',
  },
  {
    level: 2,
    name: 'Morphologique',
    abbr: 'MORPH',
    color: '#1a3a5c',
    bg: 'rgba(26,58,92,0.1)',
    desc: 'Erreurs sur les affixes, pluriels, formes verbales',
    example: 'كتب → كتبو',
    note: 'Accord morphologique erroné',
  },
  {
    level: 3,
    name: 'Lexical',
    abbr: 'LEX',
    color: '#E8A838',
    bg: 'rgba(232,168,56,0.1)',
    desc: 'Paraphasies sémantiques, substitutions lexicales',
    example: 'طاولة → كرسي',
    note: 'Paraphasie sémantique (même catégorie)',
  },
  {
    level: 4,
    name: 'Syntaxique',
    abbr: 'SYN',
    color: '#E05A4E',
    bg: 'rgba(224,90,78,0.1)',
    desc: 'Erreurs de structure phrastique, ordre des constituants',
    example: 'أنا مشيت → مشيت أنا',
    note: 'Inversion sujet-verbe',
  },
  {
    level: 5,
    name: 'Sémantique',
    abbr: 'SEM',
    color: '#4db6c1',
    bg: 'rgba(77,182,193,0.1)',
    desc: 'Néologismes, paraphasies verbales non-liées sémantiquement',
    example: 'شجرة → فانو',
    note: 'Néologisme phonologique',
  },
  {
    level: 6,
    name: 'Pragmatique',
    abbr: 'PRAG',
    color: '#b07c22',
    bg: 'rgba(176,124,34,0.1)',
    desc: 'Cohérence discursive, pertinence, tours de parole',
    example: '[Hors sujet]',
    note: 'Rupture thématique',
  },
  {
    level: 7,
    name: 'Prosodique',
    abbr: 'PROS',
    color: '#2c618b',
    bg: 'rgba(44,97,139,0.1)',
    desc: 'Anomalies d\'accentuation, intonation, rythme',
    example: '↗↘ anomalie',
    note: 'Contour intonatif atypique',
  },
];

const corpusArchitecture = [
  { category: 'Langue', value: 'Darija (arabe marocain)' },
  { category: 'Population', value: 'Adultes aphasiques post-AVC' },
  { category: 'Tâches', value: '10 types (oral + écrit)' },
  { category: 'Format audio', value: 'WAV, 16kHz, mono' },
  { category: 'Transcription', value: 'CHAT (CLAN) + TEI/XML' },
  { category: 'Niveaux annotation', value: '7 niveaux hiérarchiques' },
  { category: 'Compatibilité', value: 'CHILDES, TalkBank' },
  { category: 'Licence', value: 'Recherche académique' },
];

const darijaExample = {
  original: 'أنا... أنا طاولة... لا، الحاجة الكبيرة ديال الماكلة',
  tokens: [
    { text: 'أنا', type: 'OK', color: '#6b7280' },
    { text: '...', type: 'PAUSE', color: '#cbd5e1' },
    { text: 'أنا', type: 'REP', color: '#E8A838', label: 'Répétition' },
    { text: 'طاولة', type: 'SEM', color: '#E05A4E', label: 'Paraphasie sémantique' },
    { text: '...', type: 'PAUSE', color: '#cbd5e1' },
    { text: 'لا', type: 'SELF', color: '#4db6c1', label: 'Auto-correction' },
    { text: 'الحاجة الكبيرة ديال الماكلة', type: 'CIRC', color: '#028090', label: 'Circonlocution' },
  ],
  gloss: '"Je... je table... non, la grande chose pour manger"',
  target: 'المائدة (la table à manger)',
};

export default function Corpus() {
  const [activeLevel, setActiveLevel] = useState<number | null>(null);

  return (
    <div style={{ backgroundColor: '#F0F7F9' }}>
      {/* Header */}
      <section
        className="pt-32 pb-16 px-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a3a5c 0%, #028090 100%)' }}
      >
        <div className="max-w-7xl mx-auto relative z-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-white/20" style={{ color: '#E8A838', backgroundColor: 'rgba(232,168,56,0.1)' }}>
            Ressources linguistiques
          </span>
          <h1 className="font-display font-bold text-white text-4xl md:text-5xl mb-4">
            Corpus & Annotation
          </h1>
          <p className="text-white/70 text-lg max-w-2xl">
            Un corpus annoté de la parole aphasique en darija, première ressource de ce type au Maroc, compatible avec les standards internationaux.
          </p>
        </div>
      </section>

      {/* Architecture */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4" style={{ backgroundColor: 'rgba(2,128,144,0.1)', color: '#028090' }}>
                Architecture
              </span>
              <h2 className="section-title">Structure du corpus annoté</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Le corpus KALAM est conçu selon les standards internationaux des corpus cliniques, garantissant son interopérabilité avec les ressources existantes et les outils de TAL.
              </p>
              <div className="overflow-hidden rounded-xl border border-gray-200">
                <table className="w-full text-sm">
                  <tbody>
                    {corpusArchitecture.map((row, i) => (
                      <tr key={row.category} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-4 py-3 font-semibold text-gray-700 border-r border-gray-100 w-1/3">{row.category}</td>
                        <td className="px-4 py-3 text-gray-600">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4" style={{ backgroundColor: 'rgba(232,168,56,0.1)', color: '#E8A838' }}>
                Exemple d'annotation
              </span>
              <h2 className="section-title text-2xl">Tâche de dénomination</h2>
              <div className="rounded-xl overflow-hidden border border-gray-200">
                {/* Arabic text - RTL */}
                <div className="p-5 bg-gray-50 border-b border-gray-200" dir="rtl">
                  <p className="text-xs text-gray-500 mb-3 text-left" dir="ltr">Production du patient :</p>
                  <div className="flex flex-wrap gap-2 justify-end">
                    {darijaExample.tokens.map((token, i) => (
                      <span
                        key={i}
                        className="relative group cursor-default"
                      >
                        <span
                          className="px-2 py-1 rounded text-sm font-medium"
                          style={{
                            backgroundColor: token.type !== 'OK' && token.type !== 'PAUSE' ? `${token.color}20` : 'transparent',
                            color: token.type !== 'OK' ? token.color : '#374151',
                            border: token.type !== 'OK' && token.type !== 'PAUSE' ? `1px solid ${token.color}40` : 'none',
                            fontFamily: 'Georgia, serif',
                          }}
                        >
                          {token.text}
                        </span>
                        {token.label && (
                          <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10" dir="ltr">
                            {token.label}
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-5 space-y-2 bg-white">
                  <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Analyse</div>
                  <div className="text-sm text-gray-700 italic">{darijaExample.gloss}</div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-500">Cible :</span>
                    <span className="font-semibold" style={{ color: '#028090', fontFamily: 'Georgia, serif' }}>{darijaExample.target}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-100">
                    {[
                      { type: 'REP', label: 'Répétition', color: '#E8A838' },
                      { type: 'SEM', label: 'Paraphasie sémantique', color: '#E05A4E' },
                      { type: 'SELF', label: 'Auto-correction', color: '#4db6c1' },
                      { type: 'CIRC', label: 'Circonlocution', color: '#028090' },
                    ].map(tag => (
                      <span key={tag.type} className="tag-error" style={{ backgroundColor: `${tag.color}15`, color: tag.color, border: `1px solid ${tag.color}30` }}>
                        [{tag.type}] {tag.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Annotation levels */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F0F7F9' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4" style={{ backgroundColor: 'rgba(2,128,144,0.1)', color: '#028090' }}>
              Niveaux
            </span>
            <h2 className="section-title">Les 7 niveaux d'annotation</h2>
            <p className="section-subtitle mx-auto text-center">
              Cliquez sur un niveau pour voir les détails.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3 mb-8">
            {annotationLevels.map((lvl) => (
              <button
                key={lvl.level}
                onClick={() => setActiveLevel(activeLevel === lvl.level ? null : lvl.level)}
                className="rounded-xl p-4 text-left transition-all duration-200 border-2"
                style={{
                  backgroundColor: activeLevel === lvl.level ? lvl.color : 'white',
                  borderColor: activeLevel === lvl.level ? lvl.color : 'transparent',
                  boxShadow: activeLevel === lvl.level ? `0 4px 16px ${lvl.color}30` : '0 2px 8px rgba(0,0,0,0.06)',
                }}
              >
                <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: activeLevel === lvl.level ? 'rgba(255,255,255,0.8)' : lvl.color }}>
                  N°{lvl.level}
                </div>
                <div className="font-semibold text-sm" style={{ color: activeLevel === lvl.level ? 'white' : '#1a3a5c' }}>
                  {lvl.name}
                </div>
                <div className="mt-2 inline-block px-2 py-0.5 rounded text-xs font-mono font-bold" style={{ backgroundColor: activeLevel === lvl.level ? 'rgba(255,255,255,0.2)' : lvl.bg, color: activeLevel === lvl.level ? 'white' : lvl.color }}>
                  {lvl.abbr}
                </div>
              </button>
            ))}
          </div>

          {activeLevel && (() => {
            const lvl = annotationLevels.find(l => l.level === activeLevel)!;
            return (
              <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 transition-all duration-300" style={{ borderLeftColor: lvl.color }}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Description</p>
                    <p className="text-sm text-gray-700 leading-relaxed">{lvl.desc}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Exemple (darija)</p>
                    <p className="font-mono text-lg p-3 rounded-lg" style={{ backgroundColor: lvl.bg, color: lvl.color, direction: 'rtl', fontFamily: 'Georgia, serif' }}>
                      {lvl.example}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Annotation</p>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1.5 rounded-lg text-sm font-mono font-bold" style={{ backgroundColor: lvl.color, color: 'white' }}>
                        [{lvl.abbr}]
                      </span>
                      <span className="text-sm text-gray-600">{lvl.note}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </section>
    </div>
  );
}
