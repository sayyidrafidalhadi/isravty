const theme = {
  current: 'light',

  init() {
    const stored = localStorage.getItem('isra-theme');
    if (stored === 'light' || stored === 'dark') {
      this.current = stored;
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      this.current = 'dark';
    }
    this.apply();
  },

  apply() {
    document.documentElement.classList.toggle('dark', this.current === 'dark');
    localStorage.setItem('isra-theme', this.current);
  },

  toggle() {
    this.current = this.current === 'dark' ? 'light' : 'dark';
    this.apply();
  },

  set(themeName) {
    this.current = themeName;
    this.apply();
  },
};
