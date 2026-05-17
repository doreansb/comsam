<?php
require_once __DIR__ . '/components/Navbar.php';
require_once __DIR__ . '/components/Hero.php';
require_once __DIR__ . '/components/About.php';
require_once __DIR__ . '/components/Mission.php';
require_once __DIR__ . '/components/Services.php';
require_once __DIR__ . '/components/WhyUs.php';
require_once __DIR__ . '/components/Target.php';
require_once __DIR__ . '/components/Objectives.php';
require_once __DIR__ . '/components/Contact.php';
require_once __DIR__ . '/components/Footer.php';

function renderApp(array $formData = [], bool $submitted = false): void {
    ?>
    <div class="min-h-screen bg-white">
      <?php renderNavbar(); ?>
      <?php renderHero(); ?>
      <?php renderAbout(); ?>
      <?php renderMission(); ?>
      <?php renderServices(); ?>
      <?php renderWhyUs(); ?>
      <?php renderTarget(); ?>
      <?php renderObjectives(); ?>
      <?php renderContact($formData, $submitted); ?>
      <?php renderFooter(); ?>
    </div>
    <?php
}
