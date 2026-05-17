<?php
function renderTarget(): void {
    ?>
    <section class="relative section-padding bg-white overflow-hidden">
      <div class="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-100 to-transparent"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-50/30 rounded-full blur-3xl pointer-events-none"></div>
      <div class="relative container-max">
        <div class="text-center max-w-2xl mx-auto mb-16">
          <span class="section-label">Notre cible</span>
          <h2 class="section-title mb-5">Pour qui sommes-nous <span class="gradient-text">la</span> ?</h2>
          <p class="section-subtitle mx-auto">Nos services s'adressent a tous ceux qui recherchent qualite, fiabilite et confiance.</p>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          <div class="group relative flex flex-col items-center text-center p-8 bg-white rounded-3xl border border-gray-100/80 card-premium overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-br from-primary-500 to-primary-600 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500"></div>
            <div class="relative">
              <div class="w-[72px] h-[72px] bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center text-white mb-5 shadow-lg">👤</div>
              <h3 class="font-bold text-gray-900 mb-2 text-[15px]">Particuliers</h3>
              <p class="text-xs text-gray-500 leading-relaxed">Des solutions adaptees pour simplifier votre quotidien.</p>
            </div>
          </div>
          <div class="group relative flex flex-col items-center text-center p-8 bg-white rounded-3xl border border-gray-100/80 card-premium overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-br from-secondary-400 to-secondary-500 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500"></div>
            <div class="relative">
              <div class="w-[72px] h-[72px] bg-gradient-to-br from-secondary-400 to-secondary-500 rounded-2xl flex items-center justify-center text-white mb-5 shadow-lg">👥</div>
              <h3 class="font-bold text-gray-900 mb-2 text-[15px]">Familles</h3>
              <p class="text-xs text-gray-500 leading-relaxed">Un soutien complet pour votre foyer et vos enfants.</p>
            </div>
          </div>
          <div class="group relative flex flex-col items-center text-center p-8 bg-white rounded-3xl border border-gray-100/80 card-premium overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-br from-primary-600 to-primary-700 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500"></div>
            <div class="relative">
              <div class="w-[72px] h-[72px] bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl flex items-center justify-center text-white mb-5 shadow-lg">🏢</div>
              <h3 class="font-bold text-gray-900 mb-2 text-[15px]">Entreprises</h3>
              <p class="text-xs text-gray-500 leading-relaxed">Des services professionnels pour votre activite.</p>
            </div>
          </div>
          <div class="group relative flex flex-col items-center text-center p-8 bg-white rounded-3xl border border-gray-100/80 card-premium overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-br from-secondary-500 to-secondary-600 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500"></div>
            <div class="relative">
              <div class="w-[72px] h-[72px] bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-2xl flex items-center justify-center text-white mb-5 shadow-lg">⛪</div>
              <h3 class="font-bold text-gray-900 mb-2 text-[15px]">Eglises</h3>
              <p class="text-xs text-gray-500 leading-relaxed">Un accompagnement dedie pour vos communautes.</p>
            </div>
          </div>
          <div class="group relative flex flex-col items-center text-center p-8 bg-white rounded-3xl border border-gray-100/80 card-premium overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-br from-primary-700 to-primary-800 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500"></div>
            <div class="relative">
              <div class="w-[72px] h-[72px] bg-gradient-to-br from-primary-700 to-primary-800 rounded-2xl flex items-center justify-center text-white mb-5 shadow-lg">📍</div>
              <h3 class="font-bold text-gray-900 mb-2 text-[15px]">Institutions</h3>
              <p class="text-xs text-gray-500 leading-relaxed">Des prestations sur mesure pour les organisations.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <?php
}
