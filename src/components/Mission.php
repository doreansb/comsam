<?php
function renderMission(): void {
    ?>
    <section id="mission" class="relative section-padding bg-gray-50/80 overflow-hidden">
      <div class="absolute top-1/4 -left-32 w-64 h-64 bg-primary-100/40 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute bottom-1/4 -right-32 w-64 h-64 bg-secondary-100/30 rounded-full blur-3xl pointer-events-none"></div>
      <div class="relative container-max">
        <div class="text-center max-w-2xl mx-auto mb-20">
          <span class="section-label">Nos fondements</span>
          <h2 class="section-title mb-5">Mission, Vision & <span class="gradient-text">Valeurs</span></h2>
          <p class="section-subtitle mx-auto">Les piliers qui guident chacune de nos actions au quotidien.</p>
        </div>
        <div class="grid md:grid-cols-2 gap-6 mb-20">
          <div class="group relative bg-white rounded-3xl p-10 border border-gray-100/80 shadow-sm overflow-hidden">
            <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-400 to-primary-600"></div>
            <div class="relative">
              <div class="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mb-7">🎯</div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Notre Mission</h3>
              <p class="text-gray-500 leading-relaxed text-[15px]">Fournir des services fiables et professionnels d'aide a la personne, en repondant aux besoins quotidiens des familles et des entreprises de Kinshasa, tout en creant des emplois durables et en formant la jeunesse congolaise.</p>
            </div>
          </div>
          <div class="group relative rounded-3xl p-10 overflow-hidden bg-gradient-to-br from-primary-700 via-primary-800 to-primary-950">
            <div class="absolute inset-0 opacity-[0.03]" style="background-image: url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');"></div>
            <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary-300 to-secondary-500"></div>
            <div class="relative">
              <div class="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center text-secondary-400 mb-7 border border-white/10">👁️</div>
              <h3 class="text-2xl font-bold text-white mb-4">Notre Vision</h3>
              <p class="text-white/60 leading-relaxed text-[15px]">Devenir la reference en Afrique en matiere de services d'aide a la personne, en construisant un modele professionnel, digital et social qui inspire d'autres entrepreneurs du continent.</p>
            </div>
          </div>
        </div>
        <div>
          <div class="text-center mb-10">
            <div class="inline-flex items-center gap-2 mb-3">
              <div class="w-8 h-px bg-gradient-to-r from-transparent to-primary-300"></div>
              <span class="text-xs font-bold text-primary-500 uppercase tracking-widest">Nos Valeurs</span>
              <div class="w-8 h-px bg-gradient-to-l from-transparent to-primary-300"></div>
            </div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div class="group flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-gray-100/80 card-premium">
              <div class="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center text-white mb-4">⭐</div>
              <span class="font-semibold text-gray-800 text-sm">Professionnalisme</span>
            </div>
            <div class="group flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-gray-100/80 card-premium">
              <div class="w-14 h-14 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl flex items-center justify-center text-white mb-4">🛡️</div>
              <span class="font-semibold text-gray-800 text-sm">Discipline</span>
            </div>
            <div class="group flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-gray-100/80 card-premium">
              <div class="w-14 h-14 bg-gradient-to-br from-secondary-400 to-secondary-500 rounded-2xl flex items-center justify-center text-white mb-4">❤️</div>
              <span class="font-semibold text-gray-800 text-sm">Respect</span>
            </div>
            <div class="group flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-gray-100/80 card-premium">
              <div class="w-14 h-14 bg-gradient-to-br from-primary-700 to-primary-800 rounded-2xl flex items-center justify-center text-white mb-4">👥</div>
              <span class="font-semibold text-gray-800 text-sm">Confiance</span>
            </div>
            <div class="group flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-gray-100/80 card-premium">
              <div class="w-14 h-14 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-2xl flex items-center justify-center text-white mb-4">🏅</div>
              <span class="font-semibold text-gray-800 text-sm">Responsabilite</span>
            </div>
            <div class="group flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-gray-100/80 card-premium">
              <div class="w-14 h-14 bg-gradient-to-br from-primary-800 to-primary-900 rounded-2xl flex items-center justify-center text-white mb-4">⚡</div>
              <span class="font-semibold text-gray-800 text-sm">Excellence</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    <?php
}
