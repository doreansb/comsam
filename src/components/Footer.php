<?php
function renderFooter(): void {
    ?>
    <footer class="relative bg-primary-950 text-white overflow-hidden">
      <div class="h-px bg-gradient-to-r from-transparent via-primary-700 to-transparent"></div>
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-1/2 -right-1/4 w-[500px] h-[500px] bg-primary-800/20 rounded-full blur-[120px]"></div>
        <div class="absolute -bottom-1/2 -left-1/4 w-[400px] h-[400px] bg-secondary-400/5 rounded-full blur-[100px]"></div>
      </div>
      <div class="relative container-max section-padding !py-16">
        <div class="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-14">
          <div class="sm:col-span-2 lg:col-span-4">
            <div class="flex items-center gap-3 mb-5">
              <div class="w-11 h-11 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center font-bold text-lg shadow-lg shadow-primary-500/20">C</div>
              <div class="flex flex-col">
                <span class="font-bold text-xl tracking-tight leading-none">COMSAP</span>
                <span class="text-[10px] font-medium tracking-widest uppercase text-white/30">Aide a la personne</span>
              </div>
            </div>
            <p class="text-white/40 text-sm leading-relaxed max-w-xs mb-6">Compagnie de Services d'Aide a la Personne. Pour une vie simplifiee a Kinshasa et en RDC.</p>
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span class="text-white/40 text-xs font-medium">Disponible maintenant</span>
            </div>
          </div>
          <div class="lg:col-span-2">
            <h4 class="font-semibold text-sm text-white/80 mb-5 uppercase tracking-wider">Navigation</h4>
            <ul class="space-y-3">
              <li><a href="#hero" class="text-white/40 hover:text-white text-sm transition-colors duration-300 hover:translate-x-1 inline-block">Accueil</a></li>
              <li><a href="#about" class="text-white/40 hover:text-white text-sm transition-colors duration-300 hover:translate-x-1 inline-block">A propos</a></li>
              <li><a href="#mission" class="text-white/40 hover:text-white text-sm transition-colors duration-300 hover:translate-x-1 inline-block">Mission</a></li>
              <li><a href="#services" class="text-white/40 hover:text-white text-sm transition-colors duration-300 hover:translate-x-1 inline-block">Services</a></li>
              <li><a href="#contact" class="text-white/40 hover:text-white text-sm transition-colors duration-300 hover:translate-x-1 inline-block">Contact</a></li>
            </ul>
          </div>
          <div class="lg:col-span-3">
            <h4 class="font-semibold text-sm text-white/80 mb-5 uppercase tracking-wider">Services</h4>
            <ul class="space-y-3 text-white/40 text-sm">
              <li>Services a domicile</li>
              <li>Services familiaux</li>
              <li>Education</li>
              <li>Mobilite</li>
              <li>Services professionnels</li>
              <li>Securite</li>
            </ul>
          </div>
          <div class="lg:col-span-3">
            <h4 class="font-semibold text-sm text-white/80 mb-5 uppercase tracking-wider">Contact</h4>
            <div class="space-y-3 text-sm text-white/40">
              <p>Kinshasa, Republique Democratique du Congo</p>
              <p>contact@comsap.cd</p>
              <p>+243 xxx xxx xxx</p>
            </div>
          </div>
        </div>
        <div class="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p class="text-white/25 text-sm">&copy; <?php echo date('Y'); ?> COMSAP. Tous droits reserves.</p>
          <button onclick="window.scrollTo({ top: 0, behavior: 'smooth' });" class="group w-11 h-11 bg-white/[0.05] hover:bg-white/[0.1] rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 border border-white/[0.06]" aria-label="Retour en haut">↑</button>
        </div>
      </div>
    </footer>
    <?php
}
