import { useInView } from '../hooks/useInView';
import {
  GraduationCap,
  ClipboardCheck,
  Search,
  Layers,
  Eye,
  HeartHandshake,
  CheckCircle2,
} from 'lucide-react';

const reasons = [
  {
    icon: GraduationCap,
    title: 'Formation des agents',
    description: 'Chaque agent est rigoureusement forme et certifie avant toute mission, garantissant un service de qualite exceptionnel.',
    highlight: 'Certification obligatoire',
  },
  {
    icon: ClipboardCheck,
    title: 'Encadrement professionnel',
    description: 'Un encadrement structure et un suivi continu assurent la conformite aux standards les plus eleves du secteur.',
    highlight: 'Standards internationaux',
  },
  {
    icon: Search,
    title: 'Suivi rigoureux',
    description: 'Nous assurons un suivi detaille de chaque prestation pour votre satisfaction totale et votre tranquillite.',
    highlight: 'Satisfaction garantie',
  },
  {
    icon: Layers,
    title: 'Diversite des services',
    description: 'Une gamme complete de services couvrant tous vos besoins du quotidien sous un meme toit fiable.',
    highlight: '6+ services disponibles',
  },
  {
    icon: Eye,
    title: 'Vision sociale',
    description: 'Au-dela du service, nous creons des emplois et formons la jeunesse congolaise pour un impact durable.',
    highlight: 'Impact communautaire',
  },
  {
    icon: HeartHandshake,
    title: 'Accompagnement personnalise',
    description: "Chaque client beneficie d'un accompagnement sur mesure, adapte a ses besoins specifiques et a son rythme.",
    highlight: 'Service sur mesure',
  },
];

export default function WhyUs() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="why-us" className="relative section-padding bg-gray-50/80 overflow-hidden" ref={ref}>
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      <div className="absolute top-1/3 -right-32 w-64 h-64 bg-secondary-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-32 w-64 h-64 bg-primary-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative container-max">
        {/* Section header */}
        <div className={`text-center max-w-2xl mx-auto mb-20 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="section-label !bg-secondary-50 !text-secondary-700 !border-secondary-100/50">Nos atouts</span>
          <h2 className="section-title mb-5">
            Pourquoi choisir <span className="gradient-text">COMSAP</span> ?
          </h2>
          <p className="section-subtitle mx-auto">
            Ce qui nous distingue, c'est notre engagement envers l'excellence et l'humain.
          </p>
        </div>

        {/* Reasons grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`group relative bg-white rounded-3xl p-8 border border-gray-100/80 card-premium overflow-hidden ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50/0 to-primary-50/0 group-hover:from-primary-50/50 group-hover:to-white transition-all duration-500 rounded-3xl" />

              <div className="relative">
                <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-500 group-hover:text-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary-500/20 transition-all duration-500">
                  <reason.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-primary-700 transition-colors duration-300">{reason.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{reason.description}</p>

                {/* Highlight badge */}
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {reason.highlight}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
