import { useInView } from '../hooks/useInView';
import { Briefcase, Users, MapPin, Monitor, ArrowUpRight } from 'lucide-react';

const objectives = [
  {
    icon: Briefcase,
    title: 'Professionnalisation du secteur',
    description: 'Structurer et professionnaliser les services d\'aide a la personne en RDC en imposant des standards de qualite inedits.',
    number: '01',
  },
  {
    icon: Users,
    title: "Creation d'emplois",
    description: 'Generer des emplois durables et former la jeunesse congolaise pour reduire le chomage et impacter la societe.',
    number: '02',
  },
  {
    icon: MapPin,
    title: 'Expansion a Kinshasa',
    description: 'Etendre notre presence dans toutes les communes de Kinshasa pour etre au plus pres de nos clients.',
    number: '03',
  },
  {
    icon: Monitor,
    title: 'Digitalisation des services',
    description: 'Mettre en place une plateforme de reservation en ligne pour rendre nos services encore plus accessibles.',
    number: '04',
  },
];

export default function Objectives() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section className="relative section-padding overflow-hidden" ref={ref}>
      {/* Rich dark background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-primary-900 to-slate-850" />

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/4 -right-1/4 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[400px] h-[400px] bg-secondary-400/5 rounded-full blur-[100px]" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative container-max">
        <div className={`text-center max-w-2xl mx-auto mb-20 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/[0.06] text-secondary-400 text-xs font-bold rounded-full uppercase tracking-widest mb-5 border border-white/[0.08] backdrop-blur-sm">
            Nos ambitions
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight tracking-tight">
            Objectifs & <span className="text-secondary-400">Ambition</span>
          </h2>
          <p className="text-white/40 text-lg leading-relaxed">
            Une vision claire pour transformer le secteur et impacter positivement la societe.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {objectives.map((obj, index) => (
            <div
              key={index}
              className={`group relative bg-white/[0.04] backdrop-blur-sm rounded-3xl p-8 border border-white/[0.06] overflow-hidden transition-all duration-500 hover:bg-white/[0.08] hover:border-white/[0.12] hover:-translate-y-1 ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              {/* Number watermark */}
              <span className="absolute top-6 right-6 text-7xl font-bold text-white/[0.03] leading-none select-none">
                {obj.number}
              </span>

              <div className="relative flex items-start gap-5">
                <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center text-white shrink-0 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary-500/20 transition-all duration-500">
                  <obj.icon className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-white">{obj.title}</h3>
                    <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-secondary-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </div>
                  <p className="text-white/40 text-sm leading-relaxed">{obj.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
