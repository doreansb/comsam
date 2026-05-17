import { useInView } from '../hooks/useInView';
import {
  Home,
  Baby,
  BookOpen,
  Car,
  Briefcase,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Services a domicile',
    description: 'Menage, nettoyage, repassage et entretien de votre foyer par des agents qualifies et verifies.',
    features: ['Menage complet', 'Nettoyage professionnel', 'Repassage'],
    gradient: 'from-primary-500 to-primary-600',
    iconBg: 'bg-primary-50',
    iconColor: 'text-primary-600',
  },
  {
    icon: Baby,
    title: 'Services familiaux',
    description: "Garde d'enfants, accompagnement et assistance pour les familles exigeantes de Kinshasa.",
    features: ["Garde d'enfants", 'Accompagnement', 'Assistance familiale'],
    gradient: 'from-secondary-400 to-secondary-500',
    iconBg: 'bg-secondary-50',
    iconColor: 'text-secondary-600',
  },
  {
    icon: BookOpen,
    title: 'Education',
    description: 'Cours a domicile, langues et soutien scolaire pour reussir sans stress et a son rythme.',
    features: ['Cours a domicile', 'Langues', 'Soutien scolaire'],
    gradient: 'from-primary-600 to-primary-700',
    iconBg: 'bg-primary-50',
    iconColor: 'text-primary-600',
  },
  {
    icon: Car,
    title: 'Mobilite',
    description: 'Conduite automobile et transport pour vos deplacements en toute securite et confort.',
    features: ['Conduite automobile', 'Transport', 'Accompagnement'],
    gradient: 'from-secondary-500 to-secondary-600',
    iconBg: 'bg-secondary-50',
    iconColor: 'text-secondary-600',
  },
  {
    icon: Briefcase,
    title: 'Services professionnels',
    description: 'Gestion commerciale, assistance administrative et support dedie pour les entreprises.',
    features: ['Gestion commerciale', 'Assistance admin.', 'Support entreprise'],
    gradient: 'from-primary-700 to-primary-800',
    iconBg: 'bg-primary-50',
    iconColor: 'text-primary-600',
  },
  {
    icon: ShieldCheck,
    title: 'Securite',
    description: "Services de securite et surveillance pour votre tranquillite d'esprit au quotidien.",
    features: ['Surveillance', 'Gardiennage', 'Securite evenementielle'],
    gradient: 'from-primary-800 to-primary-900',
    iconBg: 'bg-primary-50',
    iconColor: 'text-primary-600',
  },
];

export default function Services() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="services" className="relative section-padding bg-white overflow-hidden" ref={ref}>
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-100 to-transparent" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-50/50 rounded-full blur-3xl pointer-events-none" />

      <div className="relative container-max">
        {/* Section header */}
        <div className={`text-center max-w-2xl mx-auto mb-20 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="section-label">Nos services</span>
          <h2 className="section-title mb-5">
            Des solutions pour <span className="gradient-text">chaque besoin</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Decouvrez notre gamme de services professionnels concus pour simplifier votre quotidien.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative bg-white rounded-3xl border border-gray-100/80 overflow-hidden card-premium ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              {/* Top gradient bar */}
              <div className={`h-1 bg-gradient-to-r ${service.gradient} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />

              <div className="p-8">
                {/* Icon + arrow */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-14 h-14 ${service.iconBg} rounded-2xl flex items-center justify-center ${service.iconColor} group-hover:scale-110 transition-all duration-500`}>
                    <service.icon className="w-7 h-7" />
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-300 group-hover:text-primary-500 group-hover:bg-primary-50 transition-all duration-500 group-hover:scale-110">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80 group-hover:border-primary-100 group-hover:bg-primary-50/50 group-hover:text-primary-600 transition-all duration-500"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
