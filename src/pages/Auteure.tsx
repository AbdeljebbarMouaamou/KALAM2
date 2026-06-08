import { GraduationCap, Stethoscope, MapPin, Mail, Linkedin, BookOpen, Users, Award } from 'lucide-react';

interface AuteureProps {
  onNavigate: (page: string) => void;
}

const education = [
  {
    degree: 'Doctorat en Neurolinguistique',
    institution: 'Université Sidi Mohammed Ben Abdellah-Fès',
    year: 'En cours',
    color: '#028090',
  },
  {
    degree: 'Master en Orthophonie',
    institution: 'Université Mohammed V — Rabat',
    year: '2019',
    color: '#1a3a5c',
  },
  {
    degree: 'Licence en Sciences du Langage',
    institution: 'Université Ibn Toufail — Kénitra',
    year: '2017',
    color: '#E8A838',
  },
];

const experience = [
  {
    role: 'Orthophoniste clinicienne',
    org: 'Cabinet Lina — Fès',
    period: '2020 — présent',
    desc: 'Prise en charge des troubles du langage acquis et développementaux. Spécialisation dans l\'aphasiologie et la rééducation des patients AVC.',
    icon: <Stethoscope size={18} />,
    color: '#028090',
  },
  {
    role: 'Bénévole & formatrice',
    org: 'Association Al Houda — Fès',
    period: '2021 — présent',
    desc: 'Sensibilisation des familles à l\'aphasie, formation des aidants et coordination avec les équipes médicales pour une prise en charge holistique.',
    icon: <Users size={18} />,
    color: '#1a3a5c',
  },
];

const publications = [
  'Mouaamou, F. (2024). "Vers une batterie d\'évaluation de l\'aphasie en darija : enquête auprès de 60 professionnels marocains." Soumis, Revue Marocaine de Linguistique Clinique.',
  'Mouaamou, F. (2023). "Plurilinguisme et aphasie au Maroc : défis diagnostiques et perspectives thérapeutiques." Communication, Colloque International de Neurolinguistique — Rabat.',
];

export default function Auteure({ onNavigate }: AuteureProps) {
  return (
    <div style={{ backgroundColor: '#F0F7F9' }}>
      {/* Header */}
      <section
        className="pt-32 pb-20 px-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a3a5c 0%, #028090 100%)' }}
      >
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-10 right-20 w-72 h-72 rounded-full border border-white" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
            {/* Photo placeholder */}
            <div className="relative flex-shrink-0">
              <div
                className="w-40 h-40 md:w-48 md:h-48 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20 flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.05))' }}
              >
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-2">
                    <span className="font-display font-bold text-3xl text-white">FM</span>
                  </div>
                  <span className="text-xs text-white/60">Photo</span>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-10 h-10 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: '#E8A838' }}>
                <Award size={18} className="text-white" />
              </div>
            </div>

            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4 border border-white/20" style={{ color: '#E8A838', backgroundColor: 'rgba(232,168,56,0.1)' }}>
                Auteure
              </span>
              <h1 className="font-display font-bold text-white text-3xl md:text-4xl mb-2">
                Dr. Fatima MOUAAMOU
              </h1>
              <p className="text-white/80 text-lg mb-4">Orthophoniste-Neurolinguiste</p>
              <div className="flex flex-wrap gap-4 text-white/60 text-sm">
                <span className="flex items-center gap-1.5">
                  <GraduationCap size={16} />
                  Doctorante — USMBA Fès
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={16} />
                  Fès, Maroc
                </span>
                <span className="flex items-center gap-1.5">
                  <Stethoscope size={16} />
                  Spécialiste en Aphasiologie
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4" style={{ backgroundColor: 'rgba(2,128,144,0.1)', color: '#028090' }}>
                Biographie
              </span>
              <h2 className="section-title">Parcours</h2>
              <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed space-y-4">
                <p>
                  Dr. Fatima MOUAAMOU est orthophoniste clinicienne et neurolinguiste en formation doctorale à l'Université Sidi Mohammed Ben Abdellah-Fès. Sa pratique clinique au Cabinet Lina lui a permis d'observer quotidiennement le fossé entre les outils d'évaluation disponibles et les besoins réels des patients marocains.
                </p>
                <p>
                  Confrontée à des patients aphasiques ne maîtrisant que la darija, elle a développé la Batterie KALAM comme réponse scientifique et clinique à cette lacune. Son approche combine rigueur neurolinguistique, sensibilité culturelle et intégration des technologies de TAL.
                </p>
                <p>
                  Engagée dans la diffusion des connaissances, elle participe bénévolement à l'Association Al Houda, où elle forme les familles et les aidants à la communication avec les personnes aphasiques.
                </p>
              </div>

              {/* Publications */}
              <div className="mt-8">
                <h3 className="font-display font-bold text-xl mb-4" style={{ color: '#1a3a5c' }}>
                  <BookOpen size={20} className="inline mr-2" style={{ color: '#028090' }} />
                  Publications & Communications
                </h3>
                <ul className="space-y-3">
                  {publications.map((pub, i) => (
                    <li key={i} className="flex gap-3 text-sm text-gray-700 leading-relaxed">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white mt-0.5" style={{ backgroundColor: '#028090' }}>{i + 1}</span>
                      <span>{pub}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Formation */}
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color: '#1a3a5c' }}>
                  <GraduationCap size={16} style={{ color: '#028090' }} />
                  Formation
                </h3>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.degree} className="border-l-2 pl-3" style={{ borderColor: edu.color }}>
                      <div className="text-sm font-semibold" style={{ color: '#1a3a5c' }}>{edu.degree}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{edu.institution}</div>
                      <div className="text-xs font-semibold mt-1" style={{ color: edu.color }}>{edu.year}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div className="rounded-xl p-5 text-white" style={{ background: 'linear-gradient(135deg, #1a3a5c, #028090)' }}>
                <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/80">Contact</h3>
                <div className="space-y-3">
                  <a href="#" className="flex items-center gap-3 text-sm text-white/80 hover:text-white transition-colors">
                    <Mail size={16} />
                    f.mouaamou@usmba.ac.ma
                  </a>
                  <a href="#" className="flex items-center gap-3 text-sm text-white/80 hover:text-white transition-colors">
                    <Linkedin size={16} />
                    LinkedIn — Dr. Fatima MOUAAMOU
                  </a>
                  <a href="#" className="flex items-center gap-3 text-sm text-white/80 hover:text-white transition-colors">
                    <GraduationCap size={16} />
                    USMBA — Labo. Linguistique
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expérience */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F0F7F9' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-title">Expérience professionnelle</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {experience.map((exp) => (
              <div key={exp.role} className="bg-white rounded-xl p-6 shadow-sm border-t-4" style={{ borderTopColor: exp.color }}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white flex-shrink-0" style={{ backgroundColor: exp.color }}>
                    {exp.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-base" style={{ color: '#1a3a5c' }}>{exp.role}</h3>
                    <p className="text-sm font-medium mb-0.5" style={{ color: exp.color }}>{exp.org}</p>
                    <p className="text-xs text-gray-400 mb-3">{exp.period}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{exp.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
