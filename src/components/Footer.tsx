import { ArrowUp } from 'lucide-react';

const footerLinks = {
  navigation: [
    { label: 'Accueil', href: '#hero' },
    { label: 'A propos', href: '#about' },
    { label: 'Mission', href: '#mission' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],
  services: [
    'Services a domicile',
    'Services familiaux',
    'Education',
    'Mobilite',
    'Services professionnels',
    'Securite',
  ],
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-primary-950 text-white overflow-hidden">
      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary-700 to-transparent" />

      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/4 w-[500px] h-[500px] bg-primary-800/20 rounded-full blur-[120px]" />
        <div className="absolute -bottom-1/2 -left-1/4 w-[400px] h-[400px] bg-secondary-400/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative container-max section-padding !py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-14">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center font-bold text-lg shadow-lg shadow-primary-500/20">
                C
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight leading-none">COMSAP</span>
                <span className="text-[10px] font-medium tracking-widest uppercase text-white/30">Aide a la personne</span>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              Compagnie de Services d'Aide a la Personne. Pour une vie simplifiee a Kinshasa et en RDC.
            </p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white/40 text-xs font-medium">Disponible maintenant</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="font-semibold text-sm text-white/80 mb-5 uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/40 hover:text-white text-sm transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="font-semibold text-sm text-white/80 mb-5 uppercase tracking-wider">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((s) => (
                <li key={s}>
                  <span className="text-white/40 text-sm">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-semibold text-sm text-white/80 mb-5 uppercase tracking-wider">Contact</h4>
            <div className="space-y-3 text-sm text-white/40">
              <p>Av. Nsingi 108, Q/Herady, C/Selembao, Kinshasa</p>
              <p>Mulambaroberto923@gmail.com</p>
              <p>+243 990 893 108</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-sm">
            &copy; {new Date().getFullYear()} COMSAP. Tous droits reserves.
          </p>
          <button
            onClick={scrollToTop}
            className="group w-11 h-11 bg-white/[0.05] hover:bg-white/[0.1] rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 border border-white/[0.06]"
            aria-label="Retour en haut"
          >
            <ArrowUp className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>
    </footer>
  );
}
