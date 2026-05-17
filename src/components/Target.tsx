import { useInView } from '../hooks/useInView';
import { User, Users, Building2, Church, Landmark } from 'lucide-react';

const targets = [
  { icon: User, label: 'Particuliers', description: 'Des solutions adaptees pour simplifier votre quotidien.', gradient: 'from-primary-500 to-primary-600' },
  { icon: Users, label: 'Familles', description: 'Un soutien complet pour votre foyer et vos enfants.', gradient: 'from-secondary-400 to-secondary-500' },
  { icon: Building2, label: 'Entreprises', description: 'Des services professionnels pour votre activite.', gradient: 'from-primary-600 to-primary-700' },
  { icon: Church, label: 'Eglises', description: 'Un accompagnement dedie pour vos communautes.', gradient: 'from-secondary-500 to-secondary-600' },
  { icon: Landmark, label: 'Institutions', description: 'Des prestations sur mesure pour les organisations.', gradient: 'from-primary-700 to-primary-800' },
];

export default function Target() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section className="relative section-padding bg-white overflow-hidden" ref={ref}>
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-100 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-50/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative container-max">
        <div className={`text-center max-w-2xl mx-auto mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="section-label">Notre cible</span>
          <h2 className="section-title mb-5">
            Pour qui sommes-nous <span className="gradient-text">la</span> ?
          </h2>
          <p className="section-subtitle mx-auto">
            Nos services s'adressent a tous ceux qui recherchent qualite, fiabilite et confiance.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {targets.map((target, index) => (
            <div
              key={index}
              className={`group relative flex flex-col items-center text-center p-8 bg-white rounded-3xl border border-gray-100/80 card-premium overflow-hidden ${
                isInView ? 'animate-scale-in' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              {/* Hover gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${target.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />

              <div className="relative">
                <div className={`w-18 h-18 w-[72px] h-[72px] bg-gradient-to-br ${target.gradient} rounded-2xl flex items-center justify-center text-white mb-5 shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-500`}>
                  <target.icon className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-[15px]">{target.label}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{target.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
