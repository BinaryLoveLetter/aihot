import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dbPath = join(__dirname, '../../data/hotspots.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('数据库连接失败:', err.message);
  } else {
    console.log('已连接到SQLite数据库');
    initTables();
  }
});

function initTables() {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS hotspots (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      summary TEXT,
      content TEXT,
      source TEXT NOT NULL,
      sourceUrl TEXT,
      category TEXT NOT NULL,
      hotIndex INTEGER DEFAULT 0,
      trend TEXT DEFAULT 'stable',
      credibility INTEGER DEFAULT 50,
      credibilityReason TEXT,
      time TEXT NOT NULL,
      image TEXT,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS blog_posts (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      summary TEXT,
      content TEXT,
      source TEXT NOT NULL,
      sourceUrl TEXT,
      category TEXT NOT NULL,
      author TEXT,
      readCount INTEGER DEFAULT 0,
      likeCount INTEGER DEFAULT 0,
      tags TEXT,
      credibility INTEGER DEFAULT 50,
      credibilityReason TEXT,
      time TEXT NOT NULL,
      image TEXT,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS github_projects (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      content TEXT,
      source TEXT NOT NULL,
      sourceUrl TEXT,
      category TEXT NOT NULL,
      author TEXT,
      stars INTEGER DEFAULT 0,
      forks INTEGER DEFAULT 0,
      language TEXT,
      languageColor TEXT,
      todayStars INTEGER DEFAULT 0,
      tags TEXT,
      credibility INTEGER DEFAULT 50,
      credibilityReason TEXT,
      time TEXT NOT NULL,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS tech_news (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      summary TEXT,
      content TEXT,
      source TEXT NOT NULL,
      sourceUrl TEXT,
      category TEXT NOT NULL,
      author TEXT,
      readCount INTEGER DEFAULT 0,
      comments INTEGER DEFAULT 0,
      tags TEXT,
      credibility INTEGER DEFAULT 50,
      credibilityReason TEXT,
      time TEXT NOT NULL,
      image TEXT,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      icon TEXT NOT NULL,
      count INTEGER DEFAULT 0
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS user_settings (
      id TEXT PRIMARY KEY,
      pushEnabled INTEGER DEFAULT 0,
      pushTime TEXT DEFAULT '09:00',
      pushFrequency TEXT DEFAULT 'daily',
      categories TEXT DEFAULT '[]',
      minCredibility INTEGER DEFAULT 50,
      wechatEnabled INTEGER DEFAULT 0,
      wechatWebhook TEXT,
      wechatKey TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      content TEXT,
      hotspots TEXT,
      sentAt TEXT NOT NULL,
      status TEXT DEFAULT 'success'
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS last_update (
      id INTEGER PRIMARY KEY,
      time TEXT NOT NULL
    )`);

    db.get('SELECT id FROM user_settings WHERE id = ?', ['default'], (err, row) => {
      if (!row) {
        db.run(`INSERT INTO user_settings (id, pushEnabled, pushTime, pushFrequency, categories, minCredibility, wechatEnabled)
                VALUES (?, 0, '09:00', 'daily', '["all"]', 50, 0)`, ['default']);
      }
    });

    db.get('SELECT id FROM last_update WHERE id = ?', [1], (err, row) => {
      if (!row) {
        db.run('INSERT INTO last_update (id, time) VALUES (?, ?)', [1, new Date().toISOString()]);
      }
    });
  });
}

export default db;
