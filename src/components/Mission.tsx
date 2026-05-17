import { useInView } from '../hooks/useInView';
import { Target, Eye, Heart, Star, Shield, Users, Award, Zap } from 'lucide-react';

const values = [
  { icon: Star, label: 'Professionnalisme', gradient: 'from-primary-500 to-primary-600' },
  { icon: Shield, label: 'Discipline', gradient: 'from-primary-600 to-primary-700' },
  { icon: Heart, label: 'Respect', gradient: 'from-secondary-400 to-secondary-500' },
  { icon: Users, label: 'Confiance', gradient: 'from-primary-700 to-primary-800' },
  { icon: Award, label: 'Responsabilite', gradient: 'from-secondary-500 to-secondary-600' },
  { icon: Zap, label: 'Excellence', gradient: 'from-primary-800 to-primary-900' },
];

export default function Mission() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="mission" className="relative section-padding bg-gray-50/80 overflow-hidden" ref={ref}>
      {/* Background accents */}
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-secondary-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative container-max">
        {/* Section header */}
        <div className={`text-center max-w-2xl mx-auto mb-20 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="section-label">Nos fondements</span>
          <h2 className="section-title mb-5">
            Mission, Vision & <span className="gradient-text">Valeurs</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Les piliers qui guident chacune de nos actions au quotidien.
          </p>
        </div>

        {/* Mission & Vision cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {/* Mission */}
          <div className={`group relative bg-white rounded-3xl p-10 border border-gray-100/80 shadow-sm card-premium overflow-hidden ${isInView ? 'animate-slide-in-left' : 'opacity-0'}`}>
            {/* Accent line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-400 to-primary-600" />

            <div className="relative">
              <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mb-7 group-hover:scale-110 transition-transform duration-500">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Notre Mission</h3>
              <p className="text-gray-500 leading-relaxed text-[15px]">
                Fournir des services fiables et professionnels d'aide a la personne,
                en repondant aux besoins quotidiens des familles et des entreprises de Kinshasa,
                tout en creant des emplois durables et en formant la jeunesse congolaise.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className={`group relative rounded-3xl p-10 overflow-hidden card-premium ${isInView ? 'animate-slide-in-right' : 'opacity-0'}`}>
            {/* Dark gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-700 via-primary-800 to-primary-950" />
            <div className="absolute inset-0 opacity-[0.03]" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />

            {/* Accent line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary-300 to-secondary-500" />

            <div className="relative">
              <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center text-secondary-400 mb-7 group-hover:scale-110 transition-transform duration-500 border border-white/10">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Notre Vision</h3>
              <p className="text-white/60 leading-relaxed text-[15px]">
                Devenir la reference en Afrique en matiere de services d'aide a la personne,
                en construisant un modele professionnel, digital et social qui inspire
                d'autres entrepreneurs du continent.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className={`${isInView ? 'animate-fade-in-up animate-delay-300' : 'opacity-0'}`}>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 mb-3">
              <div className="w-8 h-px bg-gradient-to-r from-transparent to-primary-300" />
              <span className="text-xs font-bold text-primary-500 uppercase tracking-widest">Nos Valeurs</span>
              <div className="w-8 h-px bg-gradient-to-l from-transparent to-primary-300" />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {values.map((value, index) => (
              <div
                key={index}
                className="group flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-gray-100/80 card-premium"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${value.gradient} rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 group-hover:shadow-lg transition-all duration-500`}>
                  <value.icon className="w-6 h-6" />
                </div>
                <span className="font-semibold text-gray-800 text-sm">{value.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
