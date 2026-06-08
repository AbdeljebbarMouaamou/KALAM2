export const surveyData = {
  professions: [
    { name: "Orthophonistes", value: 40, pct: 66.7 },
    { name: "Neuropsychologues", value: 5, pct: 8.3 },
    { name: "Neurologues", value: 3, pct: 5.0 },
    { name: "Chercheurs", value: 3, pct: 5.0 },
    { name: "Autres", value: 9, pct: 15.0 },
  ],
  defiLinguistique: [
    { label: "Beaucoup", value: 30, pct: 50.0 },
    { label: "Moyennement", value: 19, pct: 31.7 },
    { label: "Peu", value: 8, pct: 13.3 },
    { label: "Pas du tout", value: 3, pct: 5.0 },
  ],
  kpis: [
    { label: "Nécessité batterie", pct: 95, icon: "CheckCircle" },
    { label: "Difficultés signalées", pct: 73.3, icon: "AlertTriangle" },
    { label: "Prêts à valider", pct: 93.3, icon: "Users" },
    { label: "Intérêt formation", pct: 88.3, icon: "BookOpen" },
  ],
  duree: [
    { label: "20–30 min", value: 22 },
    { label: "30–45 min", value: 21 },
    { label: "45–60 min", value: 9 },
    { label: "60–90 min", value: 4 },
  ],
  validation: [
    { label: "Prêts à valider", pct: 93.3 },
    { label: "Intéressés par la formation", pct: 88.3 },
    { label: "Ayant utilisé outils étrangers", pct: 73.3 },
  ],
};

export const modules = [
  { id: 1, name: "Langage oral spontané", icon: "Mic", color: "bg-teal-500", desc: "Production spontanée en contexte de conversation et narration" },
  { id: 2, name: "Compréhension orale", icon: "Ear", color: "bg-navy-500", desc: "Compréhension de mots, phrases et discours en darija" },
  { id: 3, name: "Dénomination", icon: "Image", color: "bg-gold-500", desc: "Dénomination d'images d'objets, d'actions et de couleurs" },
  { id: 4, name: "Répétition", icon: "RefreshCw", color: "bg-teal-600", desc: "Répétition de mots, logatomes, phrases et structures complexes" },
  { id: 5, name: "Morphosyntaxe", icon: "AlignLeft", color: "bg-navy-600", desc: "Évaluation de la structure grammaticale et morphologique" },
  { id: 6, name: "Lecture", icon: "BookOpen", color: "bg-teal-400", desc: "Lecture à voix haute et compréhension de l'écrit en arabe standard" },
  { id: 7, name: "Écriture", icon: "PenLine", color: "bg-coral-500", desc: "Production écrite sous dictée et spontanée" },
  { id: 8, name: "Pragmatique", icon: "MessageCircle", color: "bg-gold-400", desc: "Actes de parole, inférence et usage contextuel du langage" },
  { id: 9, name: "Cognition sociale", icon: "Brain", color: "bg-navy-400", desc: "Théorie de l'esprit, reconnaissance émotionnelle et prosodie" },
  { id: 10, name: "Communication fonctionnelle", icon: "Wifi", color: "bg-teal-700", desc: "Évaluation de la communication quotidienne et de la participation sociale" },
];
