interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer style={{ backgroundColor: '#1a3a5c' }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center font-display font-bold text-white text-xl" style={{ background: 'linear-gradient(135deg, #028090, #E8A838)' }}>
                K
              </div>
              <div>
                <div className="font-display font-bold text-lg">KALAM</div>
                <div className="text-xs" style={{ color: '#E8A838' }}>كلام</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Batterie d'évaluation neurolinguistique de l'aphasie adaptée à l'arabe marocain (darija).
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider" style={{ color: '#E8A838' }}>Navigation</h4>
            <ul className="space-y-2">
              {[
                { id: 'batterie', label: 'La Batterie KALAM' },
                { id: 'enquete', label: 'Résultats de l\'enquête' },
                { id: 'corpus', label: 'Corpus & Annotation' },
                { id: 'ia', label: 'IA Clinique' },
                { id: 'demo', label: 'Démo interactive' },
              ].map(item => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ color: '#E8A838' }}>Contact</h4>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Dr. Fatima MOUAAMOU<br />
              Orthophoniste-Neurolinguiste<br />
              Doctorante — Université Sidi Mohammed Ben Abdellah-Fès
            </p>
            <button
              onClick={() => onNavigate('participer')}
              className="inline-block text-sm font-semibold px-4 py-2 rounded-lg text-white transition-all hover:opacity-90"
              style={{ backgroundColor: '#028090' }}
            >
              Nous contacter
            </button>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            © 2024 Batterie KALAM — Dr. Fatima MOUAAMOU. Tous droits réservés.
          </p>
          <p className="text-white/40 text-xs">
            Université Sidi Mohammed Ben Abdellah-Fès
          </p>
        </div>
      </div>
    </footer>
  );
}
