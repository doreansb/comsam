<?php
function renderServices(): void {
    ?>
    <section id="services" class="relative section-padding bg-white overflow-hidden">
      <div class="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-100 to-transparent"></div>
      <div class="absolute bottom-0 right-0 w-96 h-96 bg-primary-50/50 rounded-full blur-3xl pointer-events-none"></div>
      <div class="relative container-max">
        <div class="text-center max-w-2xl mx-auto mb-20">
          <span class="section-label">Nos services</span>
          <h2 class="section-title mb-5">Des solutions pour <span class="gradient-text">chaque besoin</span></h2>
          <p class="section-subtitle mx-auto">Decouvrez notre gamme de services professionnels concus pour simplifier votre quotidien.</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div class="group relative bg-white rounded-3xl border border-gray-100/80 overflow-hidden card-premium">
            <div class="h-1 bg-gradient-to-r from-primary-500 to-primary-600"></div>
            <div class="p-8">
              <div class="flex items-start justify-between mb-6">
                <div class="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600">🏠</div>
                <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-300">↗️</div>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-3">Services a domicile</h3>
              <p class="text-gray-500 text-sm leading-relaxed mb-6">Menage, nettoyage, repassage et entretien de votre foyer par des agents qualifies et verifies.</p>
              <div class="flex flex-wrap gap-2">
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Menage complet</span>
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Nettoyage professionnel</span>
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Repassage</span>
              </div>
            </div>
          </div>
          <div class="group relative bg-white rounded-3xl border border-gray-100/80 overflow-hidden card-premium">
            <div class="h-1 bg-gradient-to-r from-secondary-400 to-secondary-500"></div>
            <div class="p-8">
              <div class="flex items-start justify-between mb-6">
                <div class="w-14 h-14 bg-secondary-50 rounded-2xl flex items-center justify-center text-secondary-600">👶</div>
                <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-300">↗️</div>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-3">Services familiaux</h3>
              <p class="text-gray-500 text-sm leading-relaxed mb-6">Garde d'enfants, accompagnement et assistance pour les familles exigeantes de Kinshasa.</p>
              <div class="flex flex-wrap gap-2">
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Garde d'enfants</span>
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Accompagnement</span>
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Assistance familiale</span>
              </div>
            </div>
          </div>
          <div class="group relative bg-white rounded-3xl border border-gray-100/80 overflow-hidden card-premium">
            <div class="h-1 bg-gradient-to-r from-primary-600 to-primary-700"></div>
            <div class="p-8">
              <div class="flex items-start justify-between mb-6">
                <div class="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600">📘</div>
                <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-300">↗️</div>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-3">Education</h3>
              <p class="text-gray-500 text-sm leading-relaxed mb-6">Cours a domicile, langues et soutien scolaire pour reussir sans stress et a son rythme.</p>
              <div class="flex flex-wrap gap-2">
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Cours a domicile</span>
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Langues</span>
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Soutien scolaire</span>
              </div>
            </div>
          </div>
          <div class="group relative bg-white rounded-3xl border border-gray-100/80 overflow-hidden card-premium">
            <div class="h-1 bg-gradient-to-r from-secondary-500 to-secondary-600"></div>
            <div class="p-8">
              <div class="flex items-start justify-between mb-6">
                <div class="w-14 h-14 bg-secondary-50 rounded-2xl flex items-center justify-center text-secondary-600">🚗</div>
                <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-300">↗️</div>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-3">Mobilite</h3>
              <p class="text-gray-500 text-sm leading-relaxed mb-6">Conduite automobile et transport pour vos deplacements en toute securite et confort.</p>
              <div class="flex flex-wrap gap-2">
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Conduite automobile</span>
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Transport</span>
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Accompagnement</span>
              </div>
            </div>
          </div>
          <div class="group relative bg-white rounded-3xl border border-gray-100/80 overflow-hidden card-premium">
            <div class="h-1 bg-gradient-to-r from-primary-700 to-primary-800"></div>
            <div class="p-8">
              <div class="flex items-start justify-between mb-6">
                <div class="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600">💼</div>
                <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-300">↗️</div>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-3">Services professionnels</h3>
              <p class="text-gray-500 text-sm leading-relaxed mb-6">Gestion commerciale, assistance administrative et support dedie pour les entreprises.</p>
              <div class="flex flex-wrap gap-2">
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Gestion commerciale</span>
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Assistance admin.</span>
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Support entreprise</span>
              </div>
            </div>
          </div>
          <div class="group relative bg-white rounded-3xl border border-gray-100/80 overflow-hidden card-premium">
            <div class="h-1 bg-gradient-to-r from-primary-800 to-primary-900"></div>
            <div class="p-8">
              <div class="flex items-start justify-between mb-6">
                <div class="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600">🛡️</div>
                <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-300">↗️</div>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-3">Securite</h3>
              <p class="text-gray-500 text-sm leading-relaxed mb-6">Services de securite et surveillance pour votre tranquillite d'esprit au quotidien.</p>
              <div class="flex flex-wrap gap-2">
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Surveillance</span>
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Gardiennage</span>
                <span class="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-lg border border-gray-100/80">Securite evenementielle</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <?php
}
