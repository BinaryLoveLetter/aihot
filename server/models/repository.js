import db from './memory-db.js';
import {
  supabaseHotspotRepository,
  supabaseNotificationRepository,
  supabaseSettingsRepository
} from './supabase-db.js';

const MAX_HOTSPOTS = 500;
const MAX_AGE_DAYS = 7;
const useSupabase = process.env.USE_SUPABASE === 'true';

function cleanupHotspots(hotspots) {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - MAX_AGE_DAYS);
  const cutoffStr = cutoff.toISOString();

  let cleaned = hotspots.filter(h => {
    const t = h.updatedAt || h.time;
    return t && t >= cutoffStr;
  });

  cleaned.sort((a, b) => {
    const aIdx = a.hotIndex || 0;
    const bIdx = b.hotIndex || 0;
    if (bIdx !== aIdx) return bIdx - aIdx;
    const aTime = a.updatedAt || a.time || '';
    const bTime = b.updatedAt || b.time || '';
    return bTime.localeCompare(aTime);
  });

  if (cleaned.length > MAX_HOTSPOTS) {
    cleaned = cleaned.slice(0, MAX_HOTSPOTS);
  }

  return cleaned;
}

export const dbQuery = (sql, params = []) => {
  return new Promise((resolve) => {
    resolve([]);
  });
};

export const dbGet = (sql, params = []) => {
  return new Promise((resolve) => {
    resolve(null);
  });
};

export const dbRun = (sql, params = []) => {
  return new Promise((resolve) => {
    resolve({ lastID: 1, changes: 1 });
  });
};

const memoryHotspotRepository = {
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

  async count(category, startTime = null) {
    let hotspots = [...db.getHotspots()];

    if (category && category !== 'all') {
      hotspots = hotspots.filter(h => h.category === category);
    }

    if (startTime) {
      hotspots = hotspots.filter(h => new Date(h.time) >= new Date(startTime));
    }

    return hotspots.length;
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
    const map = new Map();

    for (const item of existing) {
      map.set(item.id, item);
    }

    for (const item of hotspots) {
      const old = map.get(item.id);
      map.set(item.id, {
        ...old,
        ...item,
        firstSeenAt: old?.firstSeenAt || item.time,
        updatedAt: new Date().toISOString()
      });
    }

    const merged = cleanupHotspots([...map.values()]);
    db.setHotspots(merged);
  },

  async getLastUpdate() {
    return db.getLastUpdate();
  }
};

export const hotspotRepository = useSupabase ? supabaseHotspotRepository : memoryHotspotRepository;

const memorySettingsRepository = {
  async get() {
    return db.getUserSettings();
  },

  async update(settings) {
    db.setUserSettings(settings);
  }
};

export const settingsRepository = useSupabase ? supabaseSettingsRepository : memorySettingsRepository;

const memoryNotificationRepository = {
  async getAll() {
    return db.getNotifications();
  },

  async create(notification) {
    db.addNotification(notification);
  }
};

export const notificationRepository = useSupabase ? supabaseNotificationRepository : memoryNotificationRepository;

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
    const map = new Map(existing.map(p => [p.id, p]));

    for (const post of posts) {
      const old = map.get(post.id);
      map.set(post.id, {
        ...old,
        ...post,
        firstSeenAt: old?.firstSeenAt || post.time,
        updatedAt: new Date().toISOString()
      });
    }

    db.setBlogPosts([...map.values()]);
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
    const map = new Map(existing.map(p => [p.id, p]));

    for (const project of projects) {
      const old = map.get(project.id);
      map.set(project.id, {
        ...old,
        ...project,
        firstSeenAt: old?.firstSeenAt || project.time,
        updatedAt: new Date().toISOString()
      });
    }

    db.setGithubProjects([...map.values()]);
  }
};

export const techNewsRepository = {
  async getAll() {
    return db.getTechNews();
  },

  async insertMany(news) {
    const existing = db.getTechNews();
    const map = new Map(existing.map(n => [n.id, n]));

    for (const item of news) {
      const old = map.get(item.id);
      map.set(item.id, {
        ...old,
        ...item,
        firstSeenAt: old?.firstSeenAt || item.time,
        updatedAt: new Date().toISOString()
      });
    }

    db.setTechNews([...map.values()]);
  }
};

export const categoryRepository = {
  async getAll() {
    return db.getCategories();
  }
};
