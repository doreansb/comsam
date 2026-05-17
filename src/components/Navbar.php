<?php
function renderNavbar(): void {
    ?>
    <nav class="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl shadow-[0_1px_3px_rgba(0,0,0,0.05),0_20px_60px_rgba(0,0,0,0.03)] border-b border-gray-100/50">
      <div class="container-max">
        <div class="flex items-center justify-between h-20 px-4 sm:px-6 lg:px-8">
          <a href="#hero" class="flex items-center gap-3 group">
            <div class="relative w-11 h-11 rounded-xl flex items-center justify-center font-bold text-lg bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-lg shadow-primary-500/25">
              C
            </div>
            <div class="flex flex-col">
              <span class="font-bold text-xl tracking-tight leading-none text-primary-700">COMSAP</span>
              <span class="text-[10px] font-medium tracking-widest uppercase text-gray-400">Aide a la personne</span>
            </div>
          </a>

          <div class="hidden lg:flex items-center gap-1">
            <a href="#hero" class="relative px-4 py-2 rounded-lg text-sm font-medium text-primary-700 transition-all duration-300 nav-item">Accueil</a>
            <a href="#about" class="relative px-4 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-900 transition-all duration-300 nav-item">A propos</a>
            <a href="#mission" class="relative px-4 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-900 transition-all duration-300 nav-item">Mission</a>
            <a href="#services" class="relative px-4 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-900 transition-all duration-300 nav-item">Services</a>
            <a href="#why-us" class="relative px-4 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-900 transition-all duration-300 nav-item">Pourquoi nous</a>
            <a href="#contact" class="relative px-4 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-900 transition-all duration-300 nav-item">Contact</a>
            <a href="#contact" class="ml-4 inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold bg-primary-500 text-white shadow-lg shadow-primary-500/25 hover:bg-primary-600 transition-all duration-300">Nous contacter</a>
          </div>

          <button id="menu-button" class="lg:hidden p-2.5 rounded-xl text-primary-700 hover:bg-gray-50 transition-all duration-300" aria-label="Menu">
            Menu
          </button>
        </div>
      </div>

      <div id="mobile-menu" class="lg:hidden max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-out">
        <div class="bg-white/90 backdrop-blur-2xl border-t border-gray-100/50 px-4 py-4 space-y-1 shadow-2xl shadow-gray-900/5">
          <a href="#hero" class="block px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:text-primary-600 hover:bg-gray-50 transition-all duration-200">Accueil</a>
          <a href="#about" class="block px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:text-primary-600 hover:bg-gray-50 transition-all duration-200">A propos</a>
          <a href="#mission" class="block px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:text-primary-600 hover:bg-gray-50 transition-all duration-200">Mission</a>
          <a href="#services" class="block px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:text-primary-600 hover:bg-gray-50 transition-all duration-200">Services</a>
          <a href="#why-us" class="block px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:text-primary-600 hover:bg-gray-50 transition-all duration-200">Pourquoi nous</a>
          <a href="#contact" class="block px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:text-primary-600 hover:bg-gray-50 transition-all duration-200">Contact</a>
          <a href="#contact" class="block text-center btn-primary text-sm mt-3 rounded-xl">Nous contacter</a>
        </div>
      </div>
    </nav>
    <?php
}
