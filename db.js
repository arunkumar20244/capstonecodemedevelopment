const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = process.env.DB_PATH || path.join(__dirname, 'tasks.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      jira_key TEXT,
      description TEXT,
      priority TEXT DEFAULT 'Medium',
      due_date TEXT,
      completed INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.all('PRAGMA table_info(tasks)', [], (err, cols) => {
    if (err || !Array.isArray(cols)) return;
    const names = cols.map(c => c.name);
    if (!names.includes('priority')) {
      db.run("ALTER TABLE tasks ADD COLUMN priority TEXT DEFAULT 'Medium'");
    }
    if (!names.includes('due_date')) {
      db.run('ALTER TABLE tasks ADD COLUMN due_date TEXT');
    }
  });
});

module.exports = db;
