const Layout = {
  LOGO_URL: 'https://res.cloudinary.com/detke30vn/image/upload/v1782287039/IsraArabicWhiteCalligraphy_sox0ku.png',

  navLinks: [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/programmes', label: 'Programmes' },
    { href: '/admissions', label: 'Admissions' },
    { href: '/events', label: 'Events' },
    { href: '/news', label: 'News' },
    { href: '/achievements', label: 'Achievements' },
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
      <header class="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none" id="top-bar-header">
        <div class="pointer-events-auto w-full max-w-7xl mx-auto px-3 md:px-6 mt-3" id="top-bar-inner">
          <nav class="relative flex items-center justify-between rounded-2xl px-4 md:px-6 py-2.5 md:py-3 transition-all duration-700 glass-nav" id="main-nav">
            <a href="#/" class="flex items-center shrink-0">
              <img src="${this.LOGO_URL}" alt="ISRA" class="h-6 md:h-7 w-auto brightness-0 dark:invert">
            </a>
            <div class="hidden lg:flex items-center gap-0.5">
              ${this.navLinks.map(l => `
                <a href="#${l.href}" class="nav-link ${this.isActive(l.href) ? 'active' : ''}" data-href="${l.href}">${l.label}</a>
              `).join('')}
            </div>
            <div class="hidden lg:flex items-center gap-3">
              <a href="#/donate" class="btn-primary !py-2 !px-5 text-xs">Donate</a>
              <a href="#/admissions" class="btn-primary !py-2 !px-5 text-xs">Apply Now ${Components.icon('ArrowRight', 'size-3.5').outerHTML}</a>
            </div>
            <button id="mobile-menu-toggle" class="lg:hidden relative size-9 rounded-xl flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors" aria-label="Toggle menu">
              ${Components.icon('Menu', 'size-4').outerHTML}
            </button>
          </nav>
          <div id="mobile-menu" class="lg:hidden mt-2 rounded-2xl overflow-hidden bg-white/80 dark:bg-black/80 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-lg hidden">
            <div class="p-2 space-y-0.5">
              ${this.navLinks.map(l => `
                <a href="#${l.href}" class="flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all ${this.isActive(l.href) ? 'text-black bg-black/5 dark:text-white dark:bg-white/10' : 'text-gray-500 hover:text-gray-900 hover:bg-black/3 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5'}" data-href="${l.href}">
                  ${l.label}
                  ${this.isActive(l.href) ? '<span class="ml-auto size-1.5 rounded-full bg-black dark:bg-white"></span>' : ''}
                </a>
              `).join('')}
            </div>
            <div class="p-3 pt-1 border-t border-black/5 dark:border-white/10 flex gap-2">
              <a href="#/donate" class="flex-1 btn-primary !py-2.5 !text-xs text-center">Donate</a>
              <a href="#/admissions" class="flex-1 btn-primary !py-2.5 !text-xs text-center">Apply Now</a>
            </div>
          </div>
        </div>
      </header>
    `;

    // Mobile menu toggle
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    let menuOpen = false;

    toggleBtn?.addEventListener('click', () => {
      menuOpen = !menuOpen;
      mobileMenu?.classList.toggle('hidden', !menuOpen);
      toggleBtn.innerHTML = menuOpen
        ? Components.icon('X', 'size-4').outerHTML
        : Components.icon('Menu', 'size-4').outerHTML;
    });

    // Close mobile menu on navigation
    mobileMenu?.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuOpen = false;
        mobileMenu.classList.add('hidden');
        toggleBtn.innerHTML = Components.icon('Menu', 'size-4').outerHTML;
      });
    });

    // Scroll effects
    let lastScroll = 0;
    let scrolled = false;
    let hidden = false;

    window.addEventListener('scroll', () => {
      const current = window.scrollY;
      scrolled = current > 20;
      hidden = current > lastScroll && current > 200;
      lastScroll = current;

      const nav = document.getElementById('main-nav');
      const header = document.getElementById('top-bar-inner');
      if (nav) {
        nav.className = `relative flex items-center justify-between rounded-2xl px-4 md:px-6 py-2.5 md:py-3 transition-all duration-700 ${scrolled ? 'glass-nav-scrolled' : 'glass-nav'}`;
      }
      if (header) {
        header.style.transform = hidden ? 'translateY(-100px)' : 'translateY(0)';
        header.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
      }
    }, { passive: true });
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
