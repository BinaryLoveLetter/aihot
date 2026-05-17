import db from './memory-db.js';

export const dbQuery = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    resolve([]);
  });
};

export const dbGet = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    resolve(null);
  });
};

export const dbRun = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    resolve({ lastID: 1, changes: 1 });
  });
};

export const hotspotRepository = {
  async getAll(category, limit = 20, offset = 0, startTime = null) {
    let hotspots = [...db.getHotspots()];

    if (category && category !== 'all') {
      hotspots = hotspots.filter(h => h.category === category);
    }

    if (startTime) {
      hotspots = hotspots.filter(h => new Date(h.time) >= new Date(startTime));
    }

    hotspots.sort((a, b) => (b.hotIndex || 0) - (a.hotIndex || 0));

    return hotspots.slice(offset, offset + limit);
  },

  async getById(id) {
    return db.getHotspots().find(h => h.id === id) || null;
  },

  async getRelated(id, category, limit = 3) {
    return db.getHotspots()
      .filter(h => h.id !== id && h.category === category)
      .slice(0, limit);
  },

  async insertMany(hotspots) {
    const existing = db.getHotspots();
    const newMap = new Map(existing.map(h => [h.id, h]));
    hotspots.forEach(h => newMap.set(h.id, h));
    db.setHotspots([...newMap.values()]);
  },

  async getLastUpdate() {
    return db.getLastUpdate();
  }
};

export const settingsRepository = {
  async get() {
    return db.getUserSettings();
  },

  async update(settings) {
    db.setUserSettings(settings);
  }
};

export const notificationRepository = {
  async getAll() {
    return db.getNotifications();
  },

  async create(notification) {
    db.addNotification(notification);
  }
};

export const blogPostRepository = {
  async getAll(category, limit = 20, offset = 0) {
    let posts = [...db.getBlogPosts()];

    if (category && category !== 'all') {
      posts = posts.filter(p => p.category === category);
    }

    posts.sort((a, b) => (b.readCount || 0) - (a.readCount || 0));
    return posts.slice(offset, offset + limit);
  },

  async getById(id) {
    return db.getBlogPosts().find(p => p.id === id) || null;
  },

  async insertMany(posts) {
    const existing = db.getBlogPosts();
    const newMap = new Map(existing.map(p => [p.id, p]));
    posts.forEach(p => newMap.set(p.id, p));
    db.setBlogPosts([...newMap.values()]);
  },

  async getHotList(limit = 10) {
    return [...db.getBlogPosts()]
      .sort((a, b) => (b.readCount || 0) - (a.readCount || 0))
      .slice(0, limit);
  }
};

export const githubRepository = {
  async getAll() {
    return db.getGithubProjects();
  },

  async insertMany(projects) {
    const existing = db.getGithubProjects();
    const newMap = new Map(existing.map(p => [p.id, p]));
    projects.forEach(p => newMap.set(p.id, p));
    db.setGithubProjects([...newMap.values()]);
  }
};

export const techNewsRepository = {
  async getAll() {
    return db.getTechNews();
  },

  async insertMany(news) {
    const existing = db.getTechNews();
    const newMap = new Map(existing.map(n => [n.id, n]));
    news.forEach(n => newMap.set(n.id, n));
    db.setTechNews([...newMap.values()]);
  }
};

export const categoryRepository = {
  async getAll() {
    return db.getCategories();
  }
};
