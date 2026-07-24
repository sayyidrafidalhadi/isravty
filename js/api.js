const db = {
  events: [],
  news_articles: [],
  programmes: [],
  admissions: [],
  donations: [],
  achievements: [],
  subscribers: [],
};

function loadFromStorage() {
  try {
    const stored = localStorage.getItem('isra-db');
    if (stored) Object.assign(db, JSON.parse(stored));
  } catch {}
}

function saveToStorage() {
  try { localStorage.setItem('isra-db', JSON.stringify(db)); } catch {}
}

loadFromStorage();

function newId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

function now() { return new Date().toISOString(); }

function sortData(data, orderBy, ascending) {
  return [...data].sort((a, b) => {
    const va = a[orderBy] || '', vb = b[orderBy] || '';
    return ascending ? va.localeCompare(vb) : vb.localeCompare(va);
  });
}

const API = {
  async getAll(table, orderBy = 'created_at', ascending = false) {
    return sortData(db[table] || [], orderBy, ascending);
  },

  async getById(table, id) {
    const item = (db[table] || []).find(i => i.id === id);
    if (!item) throw new Error('Not found');
    return item;
  },

  async create(table, item) {
    const newItem = { id: newId(), created_at: now(), updated_at: now(), ...item };
    if (!db[table]) db[table] = [];
    db[table].unshift(newItem);
    saveToStorage();
    return newItem;
  },

  async update(table, id, updates) {
    const idx = (db[table] || []).findIndex(i => i.id === id);
    if (idx === -1) throw new Error('Not found');
    db[table][idx] = { ...db[table][idx], ...updates, updated_at: now() };
    saveToStorage();
    return db[table][idx];
  },

  async remove(table, id) {
    if (!db[table]) return;
    db[table] = db[table].filter(i => i.id !== id);
    saveToStorage();
  },

  events: {
    async getAll() { return API.getAll('events', 'date', true); },
    async getById(id) { return API.getById('events', id); },
    async create(event) { return API.create('events', event); },
    async update(id, updates) { return API.update('events', id, updates); },
    async delete(id) { return API.remove('events', id); },
    async getByStatus(status) {
      return (db.events || []).filter(e => e.status === status)
        .sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    },
  },

  news: {
    async getAll() { return API.getAll('news_articles', 'published_at'); },
    async getById(id) { return API.getById('news_articles', id); },
    async create(article) { return API.create('news_articles', article); },
    async update(id, updates) { return API.update('news_articles', id, updates); },
    async delete(id) { return API.remove('news_articles', id); },
    async getByCategory(category) {
      return (db.news_articles || []).filter(n => n.category === category)
        .sort((a, b) => (b.published_at || '').localeCompare(a.published_at || ''));
    },
  },

  programmes: {
    async getAll() { return API.getAll('programmes'); },
    async getById(id) { return API.getById('programmes', id); },
    async create(programme) { return API.create('programmes', programme); },
    async update(id, updates) { return API.update('programmes', id, updates); },
    async delete(id) { return API.remove('programmes', id); },
    async getByType(type) {
      return (db.programmes || []).filter(p => p.type === type);
    },
  },

  admissions: {
    async getAll() { return API.getAll('admissions'); },
    async getById(id) { return API.getById('admissions', id); },
    async create(admission) { return API.create('admissions', admission); },
    async update(id, updates) { return API.update('admissions', id, updates); },
    async delete(id) { return API.remove('admissions', id); },
    async getByStatus(status) {
      return (db.admissions || []).filter(a => a.status === status);
    },
  },

  donations: {
    async getAll() { return API.getAll('donations'); },
    async create(donation) { return API.create('donations', donation); },
    async getByCategory(category) {
      return (db.donations || []).filter(d => d.category === category);
    },
    async exportCSV() {
      const donations = await this.getAll();
      const headers = ['Category', 'Amount', 'Donor Name', 'Status', 'Date'];
      const rows = donations.map(d => [d.category, d.amount, d.donor_name || '', d.status, d.created_at]);
      return [headers, ...rows].map(row => row.join(',')).join('\n');
    },
  },

  achievements: {
    async getAll() { return API.getAll('achievements'); },
    async create(achievement) { return API.create('achievements', achievement); },
    async update(id, updates) { return API.update('achievements', id, updates); },
    async delete(id) { return API.remove('achievements', id); },
  },

  subscribers: {
    async getAll() { return API.getAll('subscribers'); },
    async create(subscriber) { return API.create('subscribers', subscriber); },
    generateWhatsAppLink(phoneNumber, message) {
      const encoded = encodeURIComponent(message);
      return `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encoded}`;
    },
    async optOut(id) {
      return API.update('subscribers', id, { is_active: false });
    },
  },
};
