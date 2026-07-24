function initApp() {
  theme.init();
  Layout.renderTopBar();
  Layout.renderBottomDock();
  Layout.renderFooter();

  const publicRoutes = {
    '/': 'home',
    '/about': 'about',
    '/programmes': 'programmes',
    '/events': 'events',
    '/news': 'news',
    '/brainiacs': 'brainiacs',
    '/admissions': 'admissions',
    '/donate': 'donate',
    '/achievements': 'achievements',
    '/showcase': 'showcase',
    '/subscribe': 'subscribe',
  };

  for (const [path, page] of Object.entries(publicRoutes)) {
    router.register(path, () => Pages[page]());
  }

  router.register('/admin/login', () => Pages.adminLogin());

  router.register('/admin', () => {
    const user = authState.user;
    const email = user ? escapeHtml(user.email) : 'admin@isra.com';
    return `
      <div class="min-h-screen bg-gray-100 dark:bg-black">
        <header class="admin-header">
          <div class="container mx-auto px-4 py-4 flex justify-between items-center">
            <h1 class="text-2xl font-bold text-gray-900 dark:text-white">ISRA Admin Dashboard</h1>
            <div class="flex items-center gap-4">
              <span class="text-gray-500">${email}</span>
              <a href="#/" class="text-black dark:text-white font-medium hover:underline">View Website</a>
            </div>
          </div>
        </header>
        <main class="container mx-auto px-4 py-8">${Pages.admin()}</main>
      </div>
    `;
  });

  router.beforeEach((path) => {
    const isAdminRoute = path.startsWith('/admin');
    const appShell = document.getElementById('app-shell');

    if (isAdminRoute) {
      appShell.innerHTML = '<main id="main-content" class="pb-16 md:pb-20"></main>';
    } else {
      appShell.innerHTML = `
        <div id="top-bar-container"></div>
        <main id="main-content" class="pb-16 md:pb-20"></main>
        <div id="bottom-dock-container"></div>
        <div id="footer-container"></div>
      `;
      Layout.renderTopBar();
      Layout.renderBottomDock();
      Layout.renderFooter();
    }
    return true;
  });

  router.init();

  document.addEventListener('click', handleGlobalClick);
  document.addEventListener('input', handleGlobalInput);
}

function handleGlobalClick(e) {
  const progFilterBtn = e.target.closest('#programmes-filters [data-cat]');
  if (progFilterBtn) {
    document.querySelectorAll('#programmes-filters [data-cat]').forEach(b => {
      b.className = 'px-4 py-2 rounded-full text-xs font-medium transition-all bg-white dark:bg-black text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-800';
    });
    progFilterBtn.className = 'px-4 py-2 rounded-full text-xs font-medium transition-all bg-black text-white dark:bg-white dark:text-black';
    const cat = progFilterBtn.dataset.cat;
    const searchVal = (document.getElementById('programmes-search')?.value || '').toLowerCase();
    filterProgrammes(cat, searchVal);
    return;
  }

  const newsFilterBtn = e.target.closest('#news-filters [data-cat]');
  if (newsFilterBtn) {
    document.querySelectorAll('#news-filters [data-cat]').forEach(b => {
      b.className = 'px-4 py-2 rounded-full text-sm font-medium border-2 border-black/20 text-black hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10';
    });
    newsFilterBtn.className = 'px-4 py-2 rounded-full text-sm font-medium bg-black text-white dark:bg-white dark:text-black';
    filterNews(newsFilterBtn.dataset.cat);
    return;
  }

  const homeProgBtn = e.target.closest('#home-programs-filter [data-cat]');
  if (homeProgBtn) {
    document.querySelectorAll('#home-programs-filter [data-cat]').forEach(b => {
      b.className = 'px-4 py-2 rounded-full text-xs font-medium bg-gray-100 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-800';
    });
    homeProgBtn.className = 'px-4 py-2 rounded-full text-xs font-medium bg-black dark:bg-white text-white dark:text-black';
    const cat = homeProgBtn.dataset.cat;
    document.querySelectorAll('#home-programs-grid [data-category]').forEach(el => {
      el.style.display = cat === 'All' || el.dataset.category === cat ? '' : 'none';
    });
    return;
  }

  const faqBtn = e.target.closest('[data-faq]');
  if (faqBtn) {
    const idx = faqBtn.dataset.faq;
    const answer = document.querySelector(`[data-faq-answer="${idx}"]`);
    const arrow = document.querySelector(`.faq-arrow[data-faq="${idx}"]`);
    if (answer) {
      answer.classList.toggle('hidden');
      if (arrow) arrow.style.transform = answer.classList.contains('hidden') ? '' : 'rotate(180deg)';
    }
    return;
  }

  const copyBtn = e.target.closest('.copy-btn');
  if (copyBtn) {
    const text = copyBtn.dataset.copy;
    navigator.clipboard.writeText(text).then(() => {
      copyBtn.innerHTML = Components.icon('Check', 'size-3.5 text-green-500').outerHTML;
      setTimeout(() => { copyBtn.innerHTML = Components.icon('Copy', 'size-3.5 text-black').outerHTML; }, 2000);
    }).catch(() => {});
    return;
  }

  if (e.target.closest('#admin-login-form')) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const submitBtn = document.getElementById('admin-login-submit');
    const errorDiv = document.getElementById('admin-login-error');
    const errorText = document.getElementById('admin-login-error-text');

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner" style="width:16px;height:16px;border:2px solid rgba(255,255,255,0.3);border-top-color:white;border-radius:50%;animation:spin 0.6s linear infinite;display:inline-block"></span> Signing in...';
    errorDiv?.classList.add('hidden');

    signIn(email, password)
      .then(() => router.navigate('/admin'))
      .catch(() => {
        if (errorText) errorText.textContent = 'Invalid email or password';
        errorDiv?.classList.remove('hidden');
        submitBtn.disabled = false;
        submitBtn.innerHTML = `${Components.icon('LogIn', 'size-4').outerHTML} Sign In`;
      });
    return;
  }

  if (e.target.closest('#toggle-password')) {
    const pwd = document.getElementById('login-password');
    if (pwd) {
      pwd.type = pwd.type === 'password' ? 'text' : 'password';
      e.target.closest('#toggle-password').innerHTML = pwd.type === 'password'
        ? Components.icon('Eye', 'size-4').outerHTML
        : Components.icon('EyeOff', 'size-4').outerHTML;
    }
    return;
  }

  if (e.target.closest('#theme-toggle')) {
    theme.toggle();
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.innerHTML = theme.current === 'dark'
        ? Components.icon('Moon', 'size-3.5').outerHTML
        : Components.icon('Sun', 'size-3.5').outerHTML;
    }
    return;
  }
}

function handleGlobalInput(e) {
  const searchInput = e.target.closest('#programmes-search');
  if (searchInput) {
    const activeCat = document.querySelector('#programmes-filters .bg-black')?.dataset.cat || 'All';
    filterProgrammes(activeCat, searchInput.value.toLowerCase());
  }
}

function filterProgrammes(category, search) {
  const cards = document.querySelectorAll('#programmes-grid > div');
  let visibleCount = 0;
  cards.forEach(card => {
    const matchesCat = category === 'All' || card.dataset.category === category;
    const matchesSearch = !search ||
      (card.dataset.name || '').includes(search) ||
      (card.dataset.type || '').includes(search) ||
      (card.dataset.desc || '').includes(search);
    const show = matchesCat && matchesSearch;
    card.style.display = show ? '' : 'none';
    if (show) visibleCount++;
  });
  const countEl = document.getElementById('programmes-count');
  if (countEl) {
    countEl.textContent = visibleCount === 0 ? 'No institutions found' : `Showing ${visibleCount} of ${cards.length} programmes`;
  }
}

function filterNews(category) {
  const cards = document.querySelectorAll('#news-grid > div');
  cards.forEach(card => {
    card.style.display = category === 'All' || card.dataset.category === category ? '' : 'none';
  });
}

document.addEventListener('DOMContentLoaded', initApp);
