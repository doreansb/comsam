import { ArrowRight, Phone, Sparkles } from 'lucide-react';

export default function Hero() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Multi-layer background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800" />

      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] bg-primary-500/20 rounded-full blur-[120px] animate-float" />
        <div className="absolute top-1/2 -left-1/4 w-[500px] h-[500px] bg-secondary-400/10 rounded-full blur-[100px] animate-float-slow" />
        <div className="absolute -bottom-1/4 right-1/3 w-[400px] h-[400px] bg-primary-400/15 rounded-full blur-[80px] animate-float" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Diagonal accent line */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.03]">
        <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-white to-transparent transform rotate-[30deg] origin-top-right translate-x-[-30%]" />
      </div>

      <div className="relative container-max section-padding !pt-36 !pb-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left content */}
          <div className="lg:col-span-7">
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-white/[0.07] backdrop-blur-md rounded-full border border-white/[0.1] mb-8 animate-fade-in">
              <Sparkles className="w-4 h-4 text-secondary-400" />
              <span className="text-white/80 text-sm font-medium">A Kinshasa, votre bien-etre est notre priorite</span>
            </div>

            {/* Main heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] mb-6 animate-fade-in-up">
              <span className="block">COM</span>
              <span className="block gradient-text bg-gradient-to-r from-secondary-300 via-secondary-400 to-secondary-300 bg-[length:200%_auto] animate-gradient-shift">SAP</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/50 font-light mb-3 animate-fade-in-up animate-delay-100 tracking-wide">
              Compagnie de Services d'Aide a la Personne
            </p>

            {/* Slogan */}
            <p className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white/90 mb-6 animate-fade-in-up animate-delay-200 leading-tight">
              Pour une vie{' '}
              <span className="relative">
                <span className="relative z-10 text-secondary-400">simplifiee</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-secondary-400/20 rounded-sm -z-0" />
              </span>
            </p>

            {/* Description */}
            <p className="text-base sm:text-lg text-white/50 max-w-xl mb-10 leading-relaxed animate-fade-in-up animate-delay-300">
              Nous offrons des services professionnels et fiables pour vous simplifier le quotidien.
              Du menage a la garde d'enfants, de l'education a la mobilite, COMSAP est votre partenaire de confiance.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animate-delay-400">
              <button
                onClick={() => handleClick('#contact')}
                className="btn-secondary text-base !px-10 !py-4"
              >
                Demander un service
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              <button
                onClick={() => handleClick('#contact')}
                className="btn-outline text-base !px-10 !py-4"
              >
                <Phone className="w-5 h-5 mr-2" />
                Nous contacter
              </button>
            </div>
          </div>

          {/* Right side - Stats card */}
          <div className="lg:col-span-5 animate-fade-in-up animate-delay-500">
            <div className="relative">
              {/* Main card */}
              <div className="bg-white/[0.06] backdrop-blur-xl rounded-3xl border border-white/[0.08] p-8 shadow-2xl">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-white/60 text-sm font-medium">Services actifs</span>
                </div>

                <div className="space-y-6">
                  {[
                    { number: '6+', label: 'Services disponibles', icon: '01' },
                    { number: '100%', label: 'Agents formes et certifies', icon: '02' },
                    { number: '24/7', label: 'Disponibilite continue', icon: '03' },
                  ].map((stat, i) => (
                    <div key={i} className="flex items-center gap-5 group">
                      <span className="text-xs font-mono text-white/20 font-bold">{stat.icon}</span>
                      <div className="flex-1">
                        <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight">{stat.number}</div>
                        <div className="text-sm text-white/40 mt-0.5">{stat.label}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Decorative line */}
                <div className="mt-8 pt-6 border-t border-white/[0.06]">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {['bg-primary-400', 'bg-secondary-400', 'bg-primary-300'].map((bg, i) => (
                        <div key={i} className={`w-8 h-8 ${bg} rounded-full border-2 border-primary-900 flex items-center justify-center text-[10px] font-bold text-white`}>
                          {['M', 'R', 'K'][i]}
                        </div>
                      ))}
                    </div>
                    <span className="text-white/40 text-sm">+200 clients satisfaits</span>
                  </div>
                </div>
              </div>

              {/* Floating accent */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-secondary-400/10 rounded-full blur-2xl animate-pulse-glow" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary-400/10 rounded-full blur-2xl animate-pulse-glow" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/30 text-xs font-medium tracking-widest uppercase">Scroll</span>
          <div className="w-5 h-8 border border-white/20 rounded-full flex justify-center pt-1.5">
            <div className="w-1 h-2 bg-white/40 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
