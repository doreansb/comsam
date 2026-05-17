import { useInView } from '../hooks/useInView';
import { User, Lightbulb, Shield, TrendingUp, Quote } from 'lucide-react';
import founderImage from '../FONDATEUR.jpeg';

const problems = [
  {
    icon: Shield,
    title: 'Manque de professionnalisme',
    description: 'Un secteur souvent informe et desorganise, sans standards de qualite.',
    number: '01',
  },
  {
    icon: User,
    title: 'Absence de confiance',
    description: 'Difficulte a trouver des prestataires fiables et verifies pour le quotidien.',
    number: '02',
  },
  {
    icon: Lightbulb,
    title: "Manque d'organisation",
    description: 'Pas de structure encadrant les travailleurs pour garantir la qualite.',
    number: '03',
  },
  {
    icon: TrendingUp,
    title: 'Chomage des jeunes',
    description: "Peu d'opportunites d'emploi formelles dans le secteur des services.",
    number: '04',
  },
];

export default function About() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="about" className="relative section-padding bg-white overflow-hidden" ref={ref}>
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-primary-50/50 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-secondary-50/30 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative container-max">
        {/* Section header */}
        <div className={`max-w-2xl mb-20 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="section-label">A propos de nous</span>
          <h2 className="section-title mb-5">
            Qui sommes-<span className="gradient-text">nous</span> ?
          </h2>
          <p className="section-subtitle">
            COMSAP est nee de la volonte de transformer le secteur des services a la personne en RDC.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Story */}
          <div className={`lg:col-span-5 ${isInView ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-8 text-white overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary-400/10 rounded-full translate-y-1/2 -translate-x-1/2" />

                <div className="relative">
                  {/* Quote icon */}
                  <Quote className="w-10 h-10 text-white/10 mb-4" />

                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-20 h-20 rounded-3xl overflow-hidden border border-white/10 shrink-0">
                      <img src={founderImage} alt="Mulamba Mbenga Roberto" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Mulamba Mbenga Roberto</h3>
                      <p className="text-white/60 font-medium text-sm">Fondateur & Directeur General</p>
                    </div>
                  </div>

                  <div className="space-y-5 text-white/70 leading-relaxed text-[15px]">
                    <p>
                      Face a un constat alarmant — les services d'aide a la personne en RDC manquent cruellement
                      de <strong className="text-white">professionnalisme</strong>, de <strong className="text-white">structure</strong> et de <strong className="text-white">confiance</strong> —
                      notre fondateur a imagine COMSAP.
                    </p>
                    <p>
                      COMSAP n'est pas qu'une entreprise de services : c'est un <strong className="text-secondary-400">projet de societe</strong> qui
                      cree de l'emploi, forme les jeunes et redonne confiance aux familles kinshasaient.
                    </p>
                    <p>
                      Depuis sa creation, COMSAP s'est donnee pour mission de structurer un secteur
                      souvent laisse a l'abandon, en offrant des services fiables, encadres par des
                      agents formes et suivis avec rigueur.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Problems solved */}
          <div className={`lg:col-span-7 ${isInView ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-6 bg-gradient-to-b from-primary-500 to-primary-300 rounded-full" />
              <h3 className="text-xl font-bold text-gray-900">
                Les problemes que nous resolvons
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {problems.map((problem, index) => (
                <div
                  key={index}
                  className="group relative bg-white rounded-2xl p-6 border border-gray-100 card-premium overflow-hidden"
                >
                  {/* Number watermark */}
                  <span className="absolute top-4 right-4 text-6xl font-bold text-gray-50 leading-none select-none">
                    {problem.number}
                  </span>

                  <div className="relative">
                    <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-500 mb-4 group-hover:bg-primary-500 group-hover:text-white transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary-500/20">
                      <problem.icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2 text-[15px]">{problem.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{problem.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
