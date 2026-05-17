<?php
function renderHero(): void {
    ?>
    <section id="hero" class="relative min-h-screen flex items-center overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800"></div>
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] bg-primary-500/20 rounded-full blur-[120px] animate-float"></div>
        <div class="absolute top-1/2 -left-1/4 w-[500px] h-[500px] bg-secondary-400/10 rounded-full blur-[100px] animate-float-slow"></div>
        <div class="absolute -bottom-1/4 right-1/3 w-[400px] h-[400px] bg-primary-400/15 rounded-full blur-[80px] animate-float"></div>
      </div>
      <div class="absolute inset-0 opacity-[0.02]" style="background-image: url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');"></div>
      <div class="absolute top-0 right-0 w-1/3 h-full opacity-[0.03]">
        <div class="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-white to-transparent transform rotate-[30deg] origin-top-right translate-x-[-30%]"></div>
      </div>

      <div class="relative container-max section-padding !pt-36 !pb-24">
        <div class="grid lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-7">
            <div class="inline-flex items-center gap-2.5 px-5 py-2.5 bg-white/[0.07] backdrop-blur-md rounded-full border border-white/[0.1] mb-8">
              <span class="text-secondary-400">✨</span>
              <span class="text-white/80 text-sm font-medium">A Kinshasa, votre bien-etre est notre priorite</span>
            </div>
            <h1 class="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] mb-6">
              <span class="block">COM</span>
              <span class="block gradient-text bg-[length:200%_auto] animate-gradient-shift">SAP</span>
            </h1>
            <p class="text-lg sm:text-xl text-white/50 font-light mb-3 tracking-wide">
              Compagnie de Services d'Aide a la Personne
            </p>
            <p class="text-2xl sm:text-3xl md:text-4xl font-semibold text-white/90 mb-6 leading-tight">
              Pour une vie <span class="relative"><span class="relative z-10 text-secondary-400">simplifiee</span><span class="absolute bottom-1 left-0 right-0 h-3 bg-secondary-400/20 rounded-sm -z-0"></span></span>
            </p>
            <p class="text-base sm:text-lg text-white/50 max-w-xl mb-10 leading-relaxed">
              Nous offrons des services professionnels et fiables pour vous simplifier le quotidien. Du menage a la garde d'enfants, de l'education a la mobilite, COMSAP est votre partenaire de confiance.
            </p>
            <div class="flex flex-col sm:flex-row gap-4">
              <a href="#contact" class="btn-secondary text-base !px-10 !py-4 inline-flex items-center gap-2">Demander un service <span>→</span></a>
              <a href="#contact" class="btn-outline text-base !px-10 !py-4 inline-flex items-center gap-2">📞 Nous contacter</a>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="relative">
              <div class="bg-white/[0.06] backdrop-blur-xl rounded-3xl border border-white/[0.08] p-8 shadow-2xl">
                <div class="flex items-center gap-3 mb-8">
                  <div class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span class="text-white/60 text-sm font-medium">Services actifs</span>
                </div>
                <div class="space-y-6">
                  <div class="flex items-center gap-5 group">
                    <span class="text-xs font-mono text-white/20 font-bold">01</span>
                    <div class="flex-1">
                      <div class="text-3xl sm:text-4xl font-bold text-white tracking-tight">6+</div>
                      <div class="text-sm text-white/40 mt-0.5">Services disponibles</div>
                    </div>
                  </div>
                  <div class="flex items-center gap-5 group">
                    <span class="text-xs font-mono text-white/20 font-bold">02</span>
                    <div class="flex-1">
                      <div class="text-3xl sm:text-4xl font-bold text-white tracking-tight">100%</div>
                      <div class="text-sm text-white/40 mt-0.5">Agents formes et certifies</div>
                    </div>
                  </div>
                  <div class="flex items-center gap-5 group">
                    <span class="text-xs font-mono text-white/20 font-bold">03</span>
                    <div class="flex-1">
                      <div class="text-3xl sm:text-4xl font-bold text-white tracking-tight">24/7</div>
                      <div class="text-sm text-white/40 mt-0.5">Disponibilite continue</div>
                    </div>
                  </div>
                </div>
                <div class="mt-8 pt-6 border-t border-white/[0.06]">
                  <div class="flex items-center gap-3">
                    <div class="flex -space-x-2">
                      <div class="w-8 h-8 bg-primary-400 rounded-full border-2 border-primary-900 flex items-center justify-center text-[10px] font-bold text-white">M</div>
                      <div class="w-8 h-8 bg-secondary-400 rounded-full border-2 border-primary-900 flex items-center justify-center text-[10px] font-bold text-white">R</div>
                      <div class="w-8 h-8 bg-primary-300 rounded-full border-2 border-primary-900 flex items-center justify-center text-[10px] font-bold text-white">K</div>
                    </div>
                    <span class="text-white/40 text-sm">+200 clients satisfaits</span>
                  </div>
                </div>
              </div>
              <div class="absolute -top-4 -right-4 w-24 h-24 bg-secondary-400/10 rounded-full blur-2xl animate-pulse-glow"></div>
              <div class="absolute -bottom-6 -left-6 w-32 h-32 bg-primary-400/10 rounded-full blur-2xl animate-pulse-glow"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <?php
}
