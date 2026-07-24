const router = {
  routes: {},
  currentRoute: null,
  beforeHooks: [],

  register(path, handler) {
    this.routes[path] = handler;
  },

  navigate(path) {
    window.location.hash = path;
  },

  getPath() {
    return window.location.hash.slice(1) || '/';
  },

  async handleRoute() {
    const path = this.getPath();

    for (const hook of this.beforeHooks) {
      const result = hook(path);
      if (result === false) return;
    }

    // Find exact match or fallback
    let handler = this.routes[path];

    if (!handler) {
      // Check for wildcard patterns like /admin/*
      for (const [pattern, h] of Object.entries(this.routes)) {
        if (pattern.includes('*')) {
          const regex = new RegExp('^' + pattern.replace('*', '.*') + '$');
          if (regex.test(path)) {
            handler = h;
            break;
          }
        }
      }
    }

    if (!handler) {
      handler = this.routes['/'] || (() => '<h1>404 - Page Not Found</h1>');
    }

    this.currentRoute = path;
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
      const result = await handler(path);
      mainContent.innerHTML = result;

      // Re-run inline scripts
      mainContent.querySelectorAll('script').forEach(oldScript => {
        const newScript = document.createElement('script');
        Array.from(oldScript.attributes).forEach(attr => {
          newScript.setAttribute(attr.name, attr.value);
        });
        newScript.textContent = oldScript.textContent;
        oldScript.parentNode.replaceChild(newScript, oldScript);
      });
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update active nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('data-href') || link.getAttribute('href');
      link.classList.toggle('active', href === path);
    });
  },

  beforeEach(hook) {
    this.beforeHooks.push(hook);
  },

  init() {
    window.addEventListener('hashchange', () => this.handleRoute());
    this.handleRoute();
  },
};
