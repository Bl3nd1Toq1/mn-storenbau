import '../css/main.css';

const isEn = window.location.pathname.startsWith('/en');
const basePath = isEn ? '/en' : '';

// Translation Helper
const t = (key) => {
  const dict = {
    de: {
      home: 'Home',
      services: 'Leistungen',
      planning: 'Beratung & Planung',
      installation: 'Verkauf & Montage',
      repair: 'Reparatur & Service',
      motorization: 'Motorisierung',
      specials: 'Sonderlösungen',
      references: 'Referenzen',
      about: 'Über Uns',
      contact: 'Kontakt'
    },
    en: {
      home: 'Home',
      services: 'Services',
      planning: 'Consulting & Planning',
      installation: 'Sales & Installation',
      repair: 'Repair & Service',
      motorization: 'Motorization',
      specials: 'Special Solutions',
      references: 'Projects',
      about: 'About Us',
      contact: 'Contact'
    }
  };
  return dict[isEn ? 'en' : 'de'][key];
};

// Dynamic Header Generator
const getHeader = () => `
<header class="site-header">
  <div class="container header-inner">
    <a href="${basePath}/" class="logo-video-link">
      <video autoplay muted loop playsinline class="logo-video">
        <source src="/videos/logo.mp4" type="video/mp4">
         MN-Storenbau GmbH
      </video>
    </a>
    <nav class="main-nav">
      <ul>
        <li><a href="${basePath}/">${isEn ? 'Home' : 'Home'}</a></li>
        <li><a href="${basePath}/#services">${t('services')}</a></li>
        <li><a href="${basePath}/references.html">${t('references')}</a></li>
        <li><a href="${basePath}/about.html">${t('about')}</a></li>
        <li><a href="${basePath}/contact.html" class="btn btn-accent btn-sm" style="padding: 0.5rem 1rem;">${t('contact')}</a></li>
        <li class="lang-switch">
          <a href="${getLangUrl('de')}" class="lang-btn ${!isEn ? 'active' : ''}">DE</a>
          <span class="sep">|</span>
          <a href="${getLangUrl('en')}" class="lang-btn ${isEn ? 'active' : ''}">EN</a>
        </li>
      </ul>
    </nav>
    <button class="mobile-menu-toggle" aria-label="Menu">
      <span></span>
      <span></span>
      <span></span>
    </button>
  </div>
</header>
`;

const getFooter = () => `
<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-col">
      <h3>MN-Storenbau GmbH</h3>
      <p>${isEn ? 'Your expert for custom sun protection, awnings, and blinds.' : 'Ihr Experte für massgeschneiderten Sonnenschutz, Markisen und Rollläden.'}</p>
    </div>
    <div class="footer-col">
      <h3>${isEn ? 'Services' : 'Leistungen'}</h3>
      <ul>
        <li><a href="${basePath}/services/planning.html">${isEn ? 'Consulting' : 'Beratung'}</a></li>
        <li><a href="${basePath}/services/installation.html">${isEn ? 'Installation' : 'Montage'}</a></li>
        <li><a href="${basePath}/services/repair.html">${isEn ? 'Repair' : 'Reparatur'}</a></li>
        <li><a href="${basePath}/services/motorization.html">${isEn ? 'Motorization' : 'Motorisierung'}</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h3>${isEn ? 'Contact' : 'Kontakt'}</h3>
      <p>Grundstrasse 11, 6343 Rotkreuz</p>
      <p>Filiale: Güterstrasse 17, 5014 Gretzenbach</p>
      <p>Tel: +41 76 385 00 87</p>
      <p>Email: info@mn-storenbau.ch</p>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="container">
      <p>&copy; ${new Date().getFullYear()} MN-Storenbau GmbH. ${isEn ? 'All rights reserved.' : 'Alle Rechte vorbehalten.'}</p>
    </div>
  </div>
</footer>
`;

function getLangUrl(targetLang) {
  const currentPath = window.location.pathname;
  if (targetLang === 'en' && !currentPath.startsWith('/en')) {
    return '/en' + currentPath;
  }
  if (targetLang === 'de' && currentPath.startsWith('/en')) {
    return currentPath.replace('/en', '') || '/';
  }
  return currentPath;
}

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  // Create Header Element
  const headerContainer = document.createElement('div');
  headerContainer.innerHTML = getHeader();
  const headerElement = headerContainer.firstElementChild;
  body.insertBefore(headerElement, body.firstChild);

  // Create Footer Element
  const footerContainer = document.createElement('div');
  footerContainer.innerHTML = getFooter();
  const footerElement = footerContainer.firstElementChild;
  body.appendChild(footerElement);

  // Mobile Menu Logic
  const toggle = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('.main-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('active');
      toggle.classList.toggle('active');
    });
  }

  // Highlight active link
  const currentPath = window.location.pathname;
  const links = document.querySelectorAll('.main-nav a');
  links.forEach(link => {
    // Exact match or active parent check could be refined, but simple check:
    // We compare href attribute to pathname, careful about relative/absolute.
    // The href generated is absolute e.g. /en/about.html.
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
      const parentLi = link.closest('.dropdown');
      if (parentLi) {
        parentLi.querySelector('a').classList.add('active');
      }
    }
  });

  // Scroll Animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  // Select elements to animate
  const animatedElements = document.querySelectorAll('section, h1, h2, p, .btn, .card, .grid, img');
  animatedElements.forEach(el => {
    // Determine if we should animate this specific element
    // We avoid animating tiny texts or wrappers if possible, but generic is fine for now
    // A clearer way: Add class to sections and cards automatically

    // Logic: Only add class if it's a block level container or heading
    el.classList.add('fade-in-section');
    observer.observe(el);
  });
});
