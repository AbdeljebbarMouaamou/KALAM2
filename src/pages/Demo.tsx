import { useState } from 'react';
import { CheckCircle, XCircle, ArrowRight, RefreshCw, Trophy, Info } from 'lucide-react';

interface DemoQuestion {
  id: number;
  imageLabel: string;
  imageSvg: React.ReactNode;
  target: string;
  targetAr: string;
  options: { text: string; correct: boolean; errorType?: string; errorLabel?: string }[];
  hint: string;
}

const questions: DemoQuestion[] = [
  {
    id: 1,
    imageLabel: 'Table',
    imageSvg: (
      <svg viewBox="0 0 120 80" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <rect x="10" y="30" width="100" height="8" rx="2" fill="currentColor" fillOpacity="0.1" />
        <line x1="20" y1="38" x2="20" y2="72" />
        <line x1="100" y1="38" x2="100" y2="72" />
        <line x1="35" y1="38" x2="35" y2="72" />
        <line x1="85" y1="38" x2="85" y2="72" />
      </svg>
    ),
    target: 'la table',
    targetAr: 'الطاولة',
    hint: 'Meuble à 4 pieds sur lequel on pose des objets',
    options: [
      { text: 'الطاولة', correct: true },
      { text: 'الكرسي', correct: false, errorType: 'SEM', errorLabel: 'Paraphasie sémantique — même catégorie de meubles' },
      { text: 'الفانوس', correct: false, errorType: 'SEM', errorLabel: 'Paraphasie sémantique distante' },
    ],
  },
  {
    id: 2,
    imageLabel: 'Stylo',
    imageSvg: (
      <svg viewBox="0 0 120 80" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <line x1="20" y1="40" x2="90" y2="40" strokeWidth="8" strokeLinecap="round" />
        <polygon points="90,40 105,35 105,45" fill="currentColor" fillOpacity="0.3" />
        <line x1="105" y1="40" x2="115" y2="40" strokeWidth="2" />
      </svg>
    ),
    target: 'le stylo',
    targetAr: 'القلم',
    hint: 'Objet pour écrire',
    options: [
      { text: 'المقص', correct: false, errorType: 'SEM', errorLabel: 'Paraphasie sémantique — objet de bureau' },
      { text: 'القلم', correct: true },
      { text: 'القلوم', correct: false, errorType: 'PHON', errorLabel: 'Paraphasie phonologique — ajout d\'une voyelle' },
    ],
  },
  {
    id: 3,
    imageLabel: 'Maison',
    imageSvg: (
      <svg viewBox="0 0 120 90" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="60,10 10,45 110,45" fill="currentColor" fillOpacity="0.1" />
        <rect x="15" y="45" width="90" height="40" fill="currentColor" fillOpacity="0.05" />
        <rect x="45" y="60" width="30" height="25" />
        <rect x="22" y="55" width="18" height="18" />
        <rect x="80" y="55" width="18" height="18" />
      </svg>
    ),
    target: 'la maison',
    targetAr: 'الدار',
    hint: 'Lieu d\'habitation',
    options: [
      { text: 'الدار', correct: true },
      { text: 'البيتة', correct: false, errorType: 'MORPH', errorLabel: 'Néologisme morphologique — suffixe incorrect' },
      { text: 'الحوش', correct: false, errorType: 'SEM', errorLabel: 'Paraphasie sémantique — synonyme partiel (cour)' },
    ],
  },
  {
    id: 4,
    imageLabel: 'Livre',
    imageSvg: (
      <svg viewBox="0 0 120 90" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <rect x="15" y="15" width="42" height="60" rx="2" fill="currentColor" fillOpacity="0.05" />
        <rect x="63" y="15" width="42" height="60" rx="2" fill="currentColor" fillOpacity="0.05" />
        <line x1="57" y1="15" x2="57" y2="75" strokeWidth="2" />
        <line x1="25" y1="30" x2="47" y2="30" strokeWidth="1.5" />
        <line x1="25" y1="38" x2="47" y2="38" strokeWidth="1.5" />
        <line x1="25" y1="46" x2="47" y2="46" strokeWidth="1.5" />
        <line x1="73" y1="30" x2="95" y2="30" strokeWidth="1.5" />
        <line x1="73" y1="38" x2="95" y2="38" strokeWidth="1.5" />
      </svg>
    ),
    target: 'le livre',
    targetAr: 'الكتاب',
    hint: 'Document imprimé avec des pages',
    options: [
      { text: 'الجريدة', correct: false, errorType: 'SEM', errorLabel: 'Paraphasie sémantique — document imprimé' },
      { text: 'الكتاب', correct: true },
      { text: 'الكتابة', correct: false, errorType: 'MORPH', errorLabel: 'Dérivation morphologique — passage nom → action' },
    ],
  },
  {
    id: 5,
    imageLabel: 'Téléphone',
    imageSvg: (
      <svg viewBox="0 0 120 90" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <rect x="35" y="10" width="50" height="70" rx="8" fill="currentColor" fillOpacity="0.05" />
        <circle cx="60" cy="72" r="4" />
        <line x1="50" y1="20" x2="70" y2="20" strokeWidth="1.5" />
        <rect x="42" y="26" width="36" height="38" rx="3" fill="currentColor" fillOpacity="0.08" />
      </svg>
    ),
    target: 'le téléphone',
    targetAr: 'التيليفون',
    hint: 'Appareil pour communiquer à distance',
    options: [
      { text: 'التيليفيزيون', correct: false, errorType: 'PHON', errorLabel: 'Paraphasie phonologique — confusion phonétique' },
      { text: 'الراديو', correct: false, errorType: 'SEM', errorLabel: 'Paraphasie sémantique — appareil électronique' },
      { text: 'التيليفون', correct: true },
    ],
  },
];

const errorColors: Record<string, string> = {
  SEM: '#E05A4E',
  PHON: '#E8A838',
  MORPH: '#1a3a5c',
};

export default function Demo() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<{ correct: boolean; errorType?: string }[]>([]);
  const [finished, setFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const q = questions[current];

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const opt = q.options[idx];
    const ans = { correct: opt.correct, errorType: opt.errorType };
    setAnswers(prev => [...prev, ans]);
    if (opt.correct) setScore(s => s + 1);
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(c => c + 1);
      setSelected(null);
      setShowHint(false);
    } else {
      setFinished(true);
    }
  };

  const handleReset = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setAnswers([]);
    setFinished(false);
    setShowHint(false);
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const errorTypes = answers.filter(a => !a.correct && a.errorType).map(a => a.errorType!);
    const freq: Record<string, number> = {};
    errorTypes.forEach(e => { freq[e] = (freq[e] || 0) + 1; });

    return (
      <div style={{ backgroundColor: '#F0F7F9' }}>
        <div className="pt-32 pb-20 px-4 min-h-screen flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-lg w-full text-center">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: pct >= 60 ? '#028090' : '#E05A4E' }}>
              <Trophy size={36} className="text-white" />
            </div>
            <h2 className="font-display font-bold text-3xl mb-2" style={{ color: '#1a3a5c' }}>
              Score : {score}/{questions.length}
            </h2>
            <p className="text-gray-500 text-sm mb-6">{pct >= 80 ? 'Excellent !' : pct >= 60 ? 'Bien !' : 'À revoir'}</p>

            {/* Radar placeholder */}
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-4">Profil d'erreurs</p>
              {Object.keys(freq).length === 0 ? (
                <p className="text-sm text-gray-500">Aucune erreur — dénomination préservée</p>
              ) : (
                <div className="space-y-2">
                  {Object.entries(freq).map(([type, count]) => (
                    <div key={type} className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold w-14 text-right" style={{ color: errorColors[type] || '#6b7280' }}>
                        [{type}]
                      </span>
                      <div className="flex-1 h-2 rounded-full bg-gray-200 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ backgroundColor: errorColors[type] || '#6b7280', width: `${(count / questions.length) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500">{count} erreur{count > 1 ? 's' : ''}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <p className="text-xs text-gray-400 mb-6">
              Ceci est une simulation simplifiée. La batterie KALAM complète comprend 10 modules et une cotation qualitative détaillée.
            </p>

            <button onClick={handleReset} className="btn-primary justify-center w-full">
              <RefreshCw size={16} />
              Recommencer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#F0F7F9' }}>
      {/* Header */}
      <section
        className="pt-32 pb-10 px-4 relative"
        style={{ background: 'linear-gradient(135deg, #1a3a5c 0%, #028090 100%)' }}
      >
        <div className="max-w-3xl mx-auto relative z-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4 border border-white/20" style={{ color: '#E8A838', backgroundColor: 'rgba(232,168,56,0.1)' }}>
            Épreuve de dénomination
          </span>
          <h1 className="font-display font-bold text-white text-3xl md:text-4xl mb-3">
            Démo interactive — KALAM
          </h1>
          <p className="text-white/70 text-sm">
            Simulation d'une épreuve de dénomination sur image. Identifiez l'image et choisissez la réponse en darija.
          </p>
        </div>
      </section>

      {/* Progress */}
      <div className="max-w-3xl mx-auto px-4 pt-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Question {current + 1} / {questions.length}
          </span>
          <span className="text-xs font-semibold" style={{ color: '#028090' }}>
            Score : {score} / {current}
          </span>
        </div>
        <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ backgroundColor: '#028090', width: `${((current) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Card */}
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* Image */}
          <div className="p-8 flex flex-col items-center border-b border-gray-100" style={{ backgroundColor: '#f8fafc' }}>
            <div className="w-48 h-36 text-gray-400 mb-4">
              {q.imageSvg}
            </div>
            <button
              onClick={() => setShowHint(!showHint)}
              className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              <Info size={14} />
              {showHint ? q.hint : 'Afficher un indice'}
            </button>
          </div>

          {/* Options */}
          <div className="p-6">
            <p className="text-sm font-semibold text-gray-600 mb-5 text-center">
              Quelle est la dénomination correcte en darija ?
            </p>
            <div className="grid grid-cols-1 gap-3">
              {q.options.map((opt, idx) => {
                let bg = 'bg-gray-50 border-gray-200 text-gray-800 hover:border-teal-400 hover:bg-teal-50';
                let icon = null;

                if (selected !== null) {
                  if (opt.correct) {
                    bg = 'border-green-400 text-white';
                    icon = <CheckCircle size={18} className="text-white" />;
                  } else if (idx === selected && !opt.correct) {
                    bg = 'border-red-400 text-white';
                    icon = <XCircle size={18} className="text-white" />;
                  } else {
                    bg = 'bg-gray-50 border-gray-200 text-gray-400 opacity-50';
                  }
                }

                const isCorrectSelected = selected !== null && opt.correct;
                const isWrongSelected = selected === idx && !opt.correct;

                return (
                  <div key={idx}>
                    <button
                      onClick={() => handleSelect(idx)}
                      disabled={selected !== null}
                      className={`w-full flex items-center justify-between px-5 py-4 rounded-xl border-2 transition-all duration-200 font-semibold text-lg ${
                        selected === null ? 'cursor-pointer' : 'cursor-default'
                      }`}
                      style={{
                        direction: 'rtl',
                        backgroundColor: isCorrectSelected ? '#028090' : isWrongSelected ? '#E05A4E' : undefined,
                        borderColor: isCorrectSelected ? '#028090' : isWrongSelected ? '#E05A4E' : '#e5e7eb',
                        color: (isCorrectSelected || isWrongSelected) ? 'white' : '#1a3a5c',
                        fontFamily: 'Georgia, serif',
                      }}
                    >
                      <span>{opt.text}</span>
                      {icon}
                    </button>
                    {selected !== null && idx === selected && !opt.correct && opt.errorType && (
                      <div className="mt-2 px-4 py-2.5 rounded-lg flex items-start gap-2" style={{ backgroundColor: `${errorColors[opt.errorType]}12`, border: `1px solid ${errorColors[opt.errorType]}30` }}>
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded" style={{ backgroundColor: errorColors[opt.errorType], color: 'white' }}>
                          {opt.errorType}
                        </span>
                        <span className="text-xs text-gray-600">{opt.errorLabel}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {selected !== null && (
              <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-sm text-gray-600">
                  Réponse cible :{' '}
                  <span className="font-bold" style={{ color: '#028090', fontFamily: 'Georgia, serif', direction: 'rtl', unicodeBidi: 'embed' }}>
                    {q.targetAr}
                  </span>
                  {' '}({q.target})
                </div>
                <button onClick={handleNext} className="btn-primary">
                  {current < questions.length - 1 ? 'Question suivante' : 'Voir les résultats'}
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
