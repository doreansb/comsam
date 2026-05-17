<?php
function renderAbout(): void {
    ?>
    <section id="about" class="relative section-padding bg-white overflow-hidden">
      <div class="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-primary-50/50 to-transparent pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-secondary-50/30 to-transparent rounded-full blur-3xl pointer-events-none"></div>
      <div class="relative container-max">
        <div class="max-w-2xl mb-20 opacity-100">
          <span class="section-label">A propos de nous</span>
          <h2 class="section-title mb-5">Qui sommes-<span class="gradient-text">nous</span> ?</h2>
          <p class="section-subtitle">COMSAP est nee de la volonte de transformer le secteur des services a la personne en RDC.</p>
        </div>
        <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div class="lg:col-span-5">
            <div class="relative">
              <div class="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-8 text-white overflow-hidden">
                <div class="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <div class="absolute bottom-0 left-0 w-24 h-24 bg-secondary-400/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
                <div class="relative">
                  <div class="w-10 h-10 text-white/10 mb-4">❝</div>
                  <div class="flex items-center gap-4 mb-8">
                    <div class="w-20 h-20 rounded-3xl overflow-hidden border border-white/10 shrink-0">
                      <img src="FONDATEUR.jpeg" alt="Mulamba Mbenga Roberto" class="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 class="text-xl font-bold">Mulamba Mbenga Roberto</h3>
                      <p class="text-white/60 font-medium text-sm">Fondateur & Directeur General</p>
                    </div>
                  </div>
                  <div class="space-y-5 text-white/70 leading-relaxed text-[15px]">
                    <p>Face a un constat alarmant — les services d'aide a la personne en RDC manquent cruellement de <strong class="text-white">professionnalisme</strong>, de <strong class="text-white">structure</strong> et de <strong class="text-white">confiance</strong> — notre fondateur a imagine COMSAP.</p>
                    <p>COMSAP n'est pas qu'une entreprise de services : c'est un <strong class="text-secondary-400">projet de societe</strong> qui cree de l'emploi, forme les jeunes et redonne confiance aux familles kinshasaient.</p>
                    <p>Depuis sa creation, COMSAP s'est donnee pour mission de structurer un secteur souvent laisse a l'abandon, en offrant des services fiables, encadres par des agents formes et suivis avec rigueur.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="lg:col-span-7">
            <div class="flex items-center gap-3 mb-8">
              <div class="w-1 h-6 bg-gradient-to-b from-primary-500 to-primary-300 rounded-full"></div>
              <h3 class="text-xl font-bold text-gray-900">Les problemes que nous resolvons</h3>
            </div>
            <div class="grid sm:grid-cols-2 gap-4">
              <div class="group relative bg-white rounded-2xl p-6 border border-gray-100 card-premium overflow-hidden">
                <span class="absolute top-4 right-4 text-6xl font-bold text-gray-50 leading-none">01</span>
                <div class="relative">
                  <div class="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-500 mb-4">🛡️</div>
                  <h4 class="font-bold text-gray-900 mb-2 text-[15px]">Manque de professionnalisme</h4>
                  <p class="text-sm text-gray-500 leading-relaxed">Un secteur souvent informe et desorganise, sans standards de qualite.</p>
                </div>
              </div>
              <div class="group relative bg-white rounded-2xl p-6 border border-gray-100 card-premium overflow-hidden">
                <span class="absolute top-4 right-4 text-6xl font-bold text-gray-50 leading-none">02</span>
                <div class="relative">
                  <div class="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-500 mb-4">👤</div>
                  <h4 class="font-bold text-gray-900 mb-2 text-[15px]">Absence de confiance</h4>
                  <p class="text-sm text-gray-500 leading-relaxed">Difficulte a trouver des prestataires fiables et verifies pour le quotidien.</p>
                </div>
              </div>
              <div class="group relative bg-white rounded-2xl p-6 border border-gray-100 card-premium overflow-hidden">
                <span class="absolute top-4 right-4 text-6xl font-bold text-gray-50 leading-none">03</span>
                <div class="relative">
                  <div class="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-500 mb-4">💡</div>
                  <h4 class="font-bold text-gray-900 mb-2 text-[15px]">Manque d'organisation</h4>
                  <p class="text-sm text-gray-500 leading-relaxed">Pas de structure encadrant les travailleurs pour garantir la qualite.</p>
                </div>
              </div>
              <div class="group relative bg-white rounded-2xl p-6 border border-gray-100 card-premium overflow-hidden">
                <span class="absolute top-4 right-4 text-6xl font-bold text-gray-50 leading-none">04</span>
                <div class="relative">
                  <div class="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-500 mb-4">📈</div>
                  <h4 class="font-bold text-gray-900 mb-2 text-[15px]">Chomage des jeunes</h4>
                  <p class="text-sm text-gray-500 leading-relaxed">Peu d'opportunites d'emploi formelles dans le secteur des services.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <?php
}
