<?php
function renderContact(array $formData = [], bool $submitted = false): void {
    $name = htmlspecialchars($formData['name'] ?? '', ENT_QUOTES, 'UTF-8');
    $email = htmlspecialchars($formData['email'] ?? '', ENT_QUOTES, 'UTF-8');
    $phone = htmlspecialchars($formData['phone'] ?? '', ENT_QUOTES, 'UTF-8');
    $service = htmlspecialchars($formData['service'] ?? '', ENT_QUOTES, 'UTF-8');
    $message = htmlspecialchars($formData['message'] ?? '', ENT_QUOTES, 'UTF-8');
    ?>
    <section id="contact" class="relative section-padding bg-gray-50/80 overflow-hidden">
      <div class="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
      <div class="absolute top-1/4 -left-32 w-64 h-64 bg-primary-100/30 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute bottom-1/4 -right-32 w-64 h-64 bg-secondary-100/20 rounded-full blur-3xl pointer-events-none"></div>
      <div class="relative container-max">
        <div class="text-center max-w-2xl mx-auto mb-20">
          <span class="section-label">Contactez-nous</span>
          <h2 class="section-title mb-5">Parlons de votre <span class="gradient-text">besoin</span></h2>
          <p class="section-subtitle mx-auto">Nous sommes a votre ecoute. N'hesitez pas a nous contacter pour toute demande.</p>
        </div>
        <div class="grid lg:grid-cols-5 gap-8 lg:gap-10">
          <div class="lg:col-span-2 space-y-5">
            <div class="relative bg-gradient-to-br from-primary-700 via-primary-800 to-primary-950 rounded-3xl p-8 text-white overflow-hidden">
              <div class="absolute top-0 right-0 w-40 h-40 bg-white/[0.03] rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div class="absolute bottom-0 left-0 w-32 h-32 bg-secondary-400/[0.05] rounded-full translate-y-1/2 -translate-x-1/2"></div>
              <div class="relative">
                <h3 class="text-xl font-bold mb-8">Informations de contact</h3>
                <div class="space-y-6">
                  <div class="flex items-start gap-4">
                    <div class="w-11 h-11 bg-white/[0.08] backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0 border border-white/[0.06]">📍</div>
                    <div>
                      <p class="font-semibold text-sm mb-0.5">Localisation</p>
                      <p class="text-white/50 text-sm">Av. Nsingi 108, Q/Herady, C/Selembao, Kinshasa</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-4">
                    <div class="w-11 h-11 bg-white/[0.08] backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0 border border-white/[0.06]">📞</div>
                    <div>
                      <p class="font-semibold text-sm mb-0.5">Telephone</p>
                      <p class="text-white/50 text-sm">+243 990 893 108</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-4">
                    <div class="w-11 h-11 bg-white/[0.08] backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0 border border-white/[0.06]">✉️</div>
                    <div>
                      <p class="font-semibold text-sm mb-0.5">Email</p>
                      <p class="text-white/50 text-sm">Mulambaroberto923@gmail.com</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-4">
                    <div class="w-11 h-11 bg-white/[0.08] backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0 border border-white/[0.06]">⏰</div>
                    <div>
                      <p class="font-semibold text-sm mb-0.5">Horaires</p>
                      <p class="text-white/50 text-sm">Lun - Sam : 7h00 - 20h00</p>
                    </div>
                  </div>
                </div>
                <a href="https://wa.me/243990893108" target="_blank" rel="noopener noreferrer" class="mt-8 flex items-center justify-center gap-2.5 w-full py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-green-500/20 hover:shadow-xl hover:shadow-green-500/30 text-sm">💬 Ecrire sur WhatsApp</a>
              </div>
            </div>
          </div>
          <div class="lg:col-span-3">
            <form method="post" class="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100/80 shadow-sm">
              <h3 class="text-xl font-bold text-gray-900 mb-1">Envoyez-nous un message</h3>
              <p class="text-gray-500 text-sm mb-8">Nous vous repondrons dans les plus brefs delais.</p>
              <div class="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label for="name" class="block text-sm font-semibold text-gray-700 mb-2">Nom complet</label>
                  <input type="text" id="name" name="name" value="<?php echo $name; ?>" required class="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 focus:bg-white transition-all duration-300 outline-none" placeholder="Votre nom" />
                </div>
                <div>
                  <label for="email" class="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input type="email" id="email" name="email" value="<?php echo $email; ?>" required class="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 focus:bg-white transition-all duration-300 outline-none" placeholder="votre@email.com" />
                </div>
              </div>
              <div class="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label for="phone" class="block text-sm font-semibold text-gray-700 mb-2">Telephone</label>
                  <input type="tel" id="phone" name="phone" value="<?php echo $phone; ?>" class="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 focus:bg-white transition-all duration-300 outline-none" placeholder="+243 xxx xxx xxx" />
                </div>
                <div>
                  <label for="service" class="block text-sm font-semibold text-gray-700 mb-2">Service souhaite</label>
                  <select id="service" name="service" class="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 focus:bg-white transition-all duration-300 outline-none cursor-pointer">
                    <option value="">Selectionnez un service</option>
                    <option value="domicile" <?php echo $service === 'domicile' ? 'selected' : ''; ?>>Services a domicile</option>
                    <option value="familiaux" <?php echo $service === 'familiaux' ? 'selected' : ''; ?>>Services familiaux</option>
                    <option value="education" <?php echo $service === 'education' ? 'selected' : ''; ?>>Education</option>
                    <option value="mobilite" <?php echo $service === 'mobilite' ? 'selected' : ''; ?>>Mobilite</option>
                    <option value="professionnel" <?php echo $service === 'professionnel' ? 'selected' : ''; ?>>Services professionnels</option>
                    <option value="securite" <?php echo $service === 'securite' ? 'selected' : ''; ?>>Securite</option>
                  </select>
                </div>
              </div>
              <div class="mb-8">
                <label for="message" class="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                <textarea id="message" name="message" rows="5" required class="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 focus:bg-white transition-all duration-300 outline-none resize-none" placeholder="Decrivez votre besoin..."><?php echo $message; ?></textarea>
              </div>
              <button type="submit" class="w-full btn-primary justify-center !py-4 !rounded-xl"><?php echo $submitted ? 'Message envoye avec succes !' : 'Envoyer le message'; ?></button>
              <?php if ($submitted): ?>
                <div class="mt-5 p-4 bg-green-50 rounded-xl border border-green-100 text-center">
                  <p class="text-sm text-green-700 font-medium">Merci ! Nous vous recontacterons tres rapidement.</p>
                </div>
              <?php endif; ?>
            </form>
          </div>
        </div>
      </div>
    </section>
    <?php
}
