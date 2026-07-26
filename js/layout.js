const Layout = {
  LOGO_URL: 'https://res.cloudinary.com/detke30vn/image/upload/v1782287039/IsraArabicWhiteCalligraphy_sox0ku.png',

  navLinks: [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/achievements', label: 'Achievements' },
    { href: '/programmes', label: 'Programmes' },
    { href: '/graduates', label: 'Alumni' },
    { href: '/news', label: 'News' },
    { href: '/donate', label: 'Support Us' },
    { href: '/enquiry', label: 'Contact' },
  ],

  isActive(href) {
    const path = router.getPath();
    if (href === '/') return path === '/';
    return path.startsWith(href);
  },

  renderTopBar() {
    const container = document.getElementById('top-bar-container');
    if (!container) return;

    container.innerHTML = `
      <header class="main-header" id="header">
        <div class="container header-container">
          <a href="#/" class="logo">
            <img src="${this.LOGO_URL}" alt="Isra Vatanappally" class="nav-brand-img">
          </a>
          <button class="hamburger" id="hamburger" aria-label="Toggle navigation">
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
          </button>
          <nav class="top-menu">
            <ul class="nav-links">
              ${this.navLinks.map(l => `
                <li><a href="#${l.href}" class="nav-link ${this.isActive(l.href) ? 'active' : ''}">${l.label}</a></li>
              `).join('')}
            </ul>
          </nav>
        </div>
      </header>
      <div class="mobile-menu-overlay" id="mobileMenuOverlay"></div>
      <nav class="mobile-menu" id="mobileMenu">
        <ul class="mobile-menu-links">
          ${this.navLinks.map(l => `
            <li><a href="#${l.href}" class="mobile-nav-link ${this.isActive(l.href) ? 'active' : ''}">${l.label}</a></li>
          `).join('')}
        </ul>
      </nav>
    `;

    // Mobile menu toggle
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOverlay = document.getElementById('mobileMenuOverlay');

    function toggleMobileMenu(open) {
      hamburger?.classList.toggle('active', open);
      mobileMenu?.classList.toggle('open', open);
      mobileOverlay?.classList.toggle('open', open);
      document.body.classList.toggle('no-scroll', open);
    }

    hamburger?.addEventListener('click', () => {
      const isOpen = hamburger.classList.contains('active');
      toggleMobileMenu(!isOpen);
    });

    mobileOverlay?.addEventListener('click', () => toggleMobileMenu(false));

    // Close mobile menu on nav link click
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => toggleMobileMenu(false));
    });

    // Close mobile menu on route change (via hashchange)
    window.addEventListener('hashchange', () => toggleMobileMenu(false));

    // Scroll effect for header
    const header = document.getElementById('header');
    const heroSection = document.querySelector('.hero-section-ref');

    const checkHeaderScroll = () => {
      if (heroSection) {
        if (window.scrollY > heroSection.offsetHeight - 50) {
          header?.classList.add('scrolled');
        } else {
          header?.classList.remove('scrolled');
        }
      }
    };

    window.addEventListener('scroll', checkHeaderScroll);
    checkHeaderScroll();
  },

  renderBottomDock() {
    const container = document.getElementById('bottom-dock-container');
    if (!container) return;

    container.innerHTML = `
      <div class="fixed bottom-0 left-0 right-0 z-40 flex justify-center pointer-events-none">
        <div class="pointer-events-auto mb-4 md:mb-6">
          <div class="glass-panel rounded-full px-2 md:px-3 py-2 flex items-center gap-1.5 shadow-sm">
            <button id="theme-toggle" aria-label="Toggle dark mode" class="flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-full text-xs font-medium text-gray-500 hover:text-black hover:bg-black/5 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/10 transition-all">
              ${theme.current === 'dark' ? Components.icon('Moon', 'size-3.5').outerHTML : Components.icon('Sun', 'size-3.5').outerHTML}
            </button>
            <span class="w-px h-4 bg-black/8 dark:bg-white/20"></span>
            <a href="tel:+919946134424" class="flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-full text-xs font-medium text-gray-500 hover:text-black hover:bg-black/5 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/10 transition-all">
              ${Components.icon('Phone', 'size-3.5').outerHTML}
              <span class="hidden sm:inline">Contact</span>
            </a>
            <span class="w-px h-4 bg-black/8 dark:bg-white/20"></span>
            <a href="#/donate" class="flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-full text-xs font-medium text-gray-500 hover:text-black hover:bg-black/10 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/10 transition-all">
              ${Components.icon('Heart', 'size-3.5').outerHTML}
              <span class="hidden sm:inline">Support</span>
            </a>
            <span class="w-px h-4 bg-black/8 dark:bg-white/20"></span>
            <a href="#/admissions" class="flex items-center gap-1.5 px-3 md:px-4 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-black to-black hover:from-black hover:to-black dark:from-white dark:to-white dark:text-black dark:hover:from-gray-200 dark:hover:to-gray-200 transition-all shadow-sm">
              Apply Now
              ${Components.icon('ArrowRight', 'size-3').outerHTML}
            </a>
          </div>
        </div>
      </div>
    `;

    // Theme toggle
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      theme.toggle();
      const btn = document.getElementById('theme-toggle');
      if (btn) {
        btn.innerHTML = theme.current === 'dark'
          ? Components.icon('Moon', 'size-3.5').outerHTML
          : Components.icon('Sun', 'size-3.5').outerHTML;
      }
    });
  },

  renderFooter() {
    const container = document.getElementById('footer-container');
    if (!container) return;

    const footerLinks = [
      { title: 'Explore', links: [
        { label: 'About ISRA', href: '/about' },
        { label: 'Programmes', href: '/programmes' },
        { label: 'Admissions', href: '/admissions' },
        { label: 'Events', href: '/events' },
        { label: 'News', href: '/news' },
      ]},
      { title: 'Community', links: [
        { label: 'Achievements', href: '/achievements' },
        { label: 'Showcase', href: '/showcase' },
        { label: 'Brainiacs', href: '/brainiacs' },
        { label: 'Subscribe', href: '/subscribe' },
      ]},
      { title: 'Support', links: [
        { label: 'Donate', href: '/donate' },
        { label: 'Contact', href: '/contact' },
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Use', href: '/terms' },
      ]},
    ];

    const contactDetails = [
      { icon: 'MapPin', label: 'Umarkhadi Nagar, Beach Road, Vatanappally, Thrissur District, Kerala, India – 680614' },
      { icon: 'Phone', label: '+91 9645 222 427' },
      { icon: 'Phone', label: '+91 487 2600193' },
      { icon: 'Phone', label: '+91 9946 134 424' },
      { icon: 'Mail', label: 'isravty@gmail.com' },
    ];

    container.innerHTML = `
      <footer class="relative bg-gray-900 dark:bg-black overflow-hidden">
        <div class="absolute top-0 left-1/4 w-96 h-96 bg-black/5 dark:bg-white/[0.03] rounded-full blur-[120px]"></div>
        <div class="absolute bottom-0 right-1/4 w-64 h-64 bg-black/3 dark:bg-white/[0.02] rounded-full blur-[80px]"></div>
        <div class="premium-container relative z-10 pt-20 pb-8">
          <div class="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
            <div class="lg:col-span-2">
              <div class="mb-5">
                <span class="text-xl font-bold font-display text-white tracking-tight">ISRA</span>
              </div>
              <p class="text-gray-500 text-sm leading-relaxed max-w-sm">
                Islamic Service and Research Academy — a multi-institutional educational and
                charitable organization dedicated to shaping leaders and transforming lives
                through holistic education, social welfare, and community development.
              </p>
              <p class="text-gray-600 text-xs mt-4">Reg. No: R-524/09</p>
            </div>
            ${footerLinks.map(group => `
              <div>
                <h4 class="text-white text-xs font-semibold uppercase tracking-[0.12em] mb-4">${group.title}</h4>
                <ul class="space-y-2.5">
                  ${group.links.map(link => `
                    <li>
                      <a href="#${link.href}" class="text-gray-500 hover:text-white text-sm transition-colors inline-flex items-center gap-1 group">
                        ${link.label}
                        <span class="opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all">${Components.icon('ArrowUpRight', 'size-3').outerHTML}</span>
                      </a>
                    </li>
                  `).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
          <div class="border-t border-white/5 pt-8 flex flex-col lg:flex-row gap-8 lg:gap-0 lg:items-end justify-between">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
              ${contactDetails.map(item => `
                <div class="flex items-start gap-2.5">
                  <span class="mt-0.5 shrink-0 text-gray-600">${Components.icon(item.icon, 'size-3.5').outerHTML}</span>
                  <span class="text-gray-500 text-xs leading-relaxed">${item.label}</span>
                </div>
              `).join('')}
            </div>
            <p class="text-gray-600 text-xs shrink-0">&copy; ${new Date().getFullYear()} ISRA Educational and Charitable Society.</p>
          </div>
        </div>
      </footer>
    `;
  },

  renderAdminLayout(email = 'admin@isra.com') {
    return `
      <div class="min-h-screen bg-gray-100 dark:bg-black">
        <header class="admin-header">
          <div class="container mx-auto px-4 py-4">
            <div class="flex justify-between items-center">
              <h1 class="text-2xl font-bold text-gray-900 dark:text-white">ISRA Admin Dashboard</h1>
              <div class="flex items-center gap-4">
                <span class="text-gray-500">${email}</span>
                <a href="#/" class="text-black dark:text-white font-medium hover:underline">View Website</a>
              </div>
            </div>
          </div>
        </header>
        <main class="container mx-auto px-4 py-8" id="admin-content"></main>
      </div>
    `;
  },
};
