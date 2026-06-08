import { useState } from 'react';
import { Send, CheckCircle, User, Briefcase, Building2, MessageSquare, BookOpen, ClipboardCheck } from 'lucide-react';

export default function Participer() {
  const [form, setForm] = useState({ nom: '', profession: '', institution: '', message: '', type: 'validation' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ backgroundColor: '#F0F7F9' }}>
        <div className="pt-32 pb-20 px-4 min-h-screen flex items-center justify-center">
          <div className="bg-white rounded-2xl p-12 shadow-lg text-center max-w-md w-full">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: '#028090' }}>
              <CheckCircle size={32} className="text-white" />
            </div>
            <h2 className="font-display font-bold text-2xl mb-4" style={{ color: '#1a3a5c' }}>
              Message envoyé !
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Merci pour votre intérêt. Dr. Fatima MOUAAMOU vous contactera dans les meilleurs délais pour discuter de votre participation au projet KALAM.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="btn-primary"
            >
              Envoyer un autre message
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
        className="pt-32 pb-16 px-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a3a5c 0%, #028090 100%)' }}
      >
        <div className="max-w-7xl mx-auto relative z-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-white/20" style={{ color: '#E8A838', backgroundColor: 'rgba(232,168,56,0.1)' }}>
            Appel à participation
          </span>
          <h1 className="font-display font-bold text-white text-4xl md:text-5xl mb-4">
            Participer au projet
          </h1>
          <p className="text-white/70 text-lg max-w-2xl">
            Orthophonistes, neurologues, neuropsychologues, chercheurs — rejoignez la communauté KALAM pour valider cet outil et améliorer la prise en charge des patients marocains.
          </p>
        </div>
      </section>

      {/* Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div
              className="rounded-xl p-8 text-white cursor-pointer group hover:scale-[1.02] transition-transform"
              style={{ background: 'linear-gradient(135deg, #028090, #026d7a)' }}
              onClick={() => setForm(f => ({ ...f, type: 'validation' }))}
            >
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-5">
                <ClipboardCheck size={24} className="text-white" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3">Participer à la validation</h3>
              <p className="text-white/80 text-sm leading-relaxed mb-4">
                Contribuez à la validation clinique de la Batterie KALAM auprès de patients aphasiques marocains. Votre expertise clinique est précieuse pour établir les normes de l'outil.
              </p>
              <ul className="space-y-1 text-sm text-white/70">
                <li>✓ Administration de la batterie en contexte clinique</li>
                <li>✓ Feedback sur l'utilisabilité et la pertinence</li>
                <li>✓ Co-publication possible</li>
              </ul>
            </div>

            <div
              className="rounded-xl p-8 text-white cursor-pointer group hover:scale-[1.02] transition-transform"
              style={{ background: 'linear-gradient(135deg, #1a3a5c, #2c618b)' }}
              onClick={() => setForm(f => ({ ...f, type: 'formation' }))}
            >
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-5">
                <BookOpen size={24} className="text-white" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3">S'inscrire à la formation</h3>
              <p className="text-white/80 text-sm leading-relaxed mb-4">
                Formation spécialisée à l'utilisation de la Batterie KALAM et à l'évaluation de l'aphasie en contexte bilingue arabe marocain-français.
              </p>
              <ul className="space-y-1 text-sm text-white/70">
                <li>✓ Fondements neurolinguistiques de l'aphasie</li>
                <li>✓ Passation et cotation de KALAM</li>
                <li>✓ Interprétation du profil clinique</li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
              <h2 className="font-display font-bold text-2xl mb-2" style={{ color: '#1a3a5c' }}>Nous contacter</h2>
              <p className="text-gray-500 text-sm mb-8">Remplissez ce formulaire et nous vous répondrons dans les 48h.</p>

              {/* Type selector */}
              <div className="flex rounded-lg overflow-hidden border border-gray-200 mb-6">
                {[
                  { id: 'validation', label: 'Validation clinique' },
                  { id: 'formation', label: 'Formation' },
                  { id: 'contact', label: 'Autre' },
                ].map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => setForm(f => ({ ...f, type: opt.id }))}
                    className="flex-1 py-2.5 text-sm font-medium transition-all duration-200"
                    style={{
                      backgroundColor: form.type === opt.id ? '#028090' : 'white',
                      color: form.type === opt.id ? 'white' : '#6b7280',
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    <User size={14} className="inline mr-1.5" />
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.nom}
                    onChange={e => setForm(f => ({ ...f, nom: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                    style={{ '--tw-ring-color': '#028090' } as React.CSSProperties}
                    placeholder="Dr. Prénom NOM"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    <Briefcase size={14} className="inline mr-1.5" />
                    Profession *
                  </label>
                  <select
                    required
                    value={form.profession}
                    onChange={e => setForm(f => ({ ...f, profession: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-teal-500 transition-colors bg-white"
                  >
                    <option value="">Sélectionner votre profession</option>
                    <option>Orthophoniste</option>
                    <option>Neurologue</option>
                    <option>Neuropsychologue</option>
                    <option>Chercheur(e) en linguistique</option>
                    <option>Médecin généraliste</option>
                    <option>Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    <Building2 size={14} className="inline mr-1.5" />
                    Institution / Cabinet
                  </label>
                  <input
                    type="text"
                    value={form.institution}
                    onChange={e => setForm(f => ({ ...f, institution: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none transition-colors"
                    placeholder="Hôpital, université, cabinet..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    <MessageSquare size={14} className="inline mr-1.5" />
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none transition-colors resize-none"
                    placeholder="Décrivez votre contexte clinique ou votre intérêt pour le projet KALAM..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary justify-center py-3.5"
                >
                  <Send size={18} />
                  Envoyer le message
                </button>

                <p className="text-xs text-gray-400 text-center">
                  Vos données sont utilisées uniquement pour ce projet de recherche. Aucune diffusion commerciale.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
