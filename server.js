const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const ALLOWED_PRIORITIES = ['High', 'Medium', 'Low'];

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/tasks', (req, res) => {
  const { priority, due_before } = req.query;
  const conditions = [];
  const params = [];

  if (priority) {
    if (!ALLOWED_PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: 'Invalid priority filter' });
    }
    conditions.push('priority = ?');
    params.push(priority);
  }
  if (due_before) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(due_before)) {
      return res.status(400).json({ error: 'Invalid due_before date format (YYYY-MM-DD)' });
    }
    conditions.push('due_date IS NOT NULL AND due_date <= ?');
    params.push(due_before);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const sql = `SELECT * FROM tasks ${whereClause} ORDER BY created_at DESC`;

  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/tasks', (req, res) => {
  const { title, jira_key, description, priority, due_date } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const normalizedPriority = priority || 'Medium';
  if (!ALLOWED_PRIORITIES.includes(normalizedPriority)) {
    return res.status(400).json({ error: 'Priority must be High, Medium, or Low' });
  }
  if (due_date && !/^\d{4}-\d{2}-\d{2}$/.test(due_date)) {
    return res.status(400).json({ error: 'Due date must be YYYY-MM-DD' });
  }

  const sql = 'INSERT INTO tasks (title, jira_key, description, priority, due_date) VALUES (?, ?, ?, ?, ?)';
  db.run(sql, [title.trim(), jira_key || '', description || '', normalizedPriority, due_date || null], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    db.get('SELECT * FROM tasks WHERE id = ?', [this.lastID], (err2, row) => {
      if (err2) return res.status(500).json({ error: err2.message });
      res.status(201).json(row);
    });
  });
});

app.patch('/api/tasks/:id', (req, res) => {
  const { completed } = req.body;
  db.run(
    'UPDATE tasks SET completed = ? WHERE id = ?',
    [completed ? 1 : 0, req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0) return res.status(404).json({ error: 'Task not found' });
      res.json({ updated: true, id: Number(req.params.id), completed: completed ? 1 : 0 });
    }
  );
});

app.delete('/api/tasks/:id', (req, res) => {
  db.run('DELETE FROM tasks WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Task not found' });
    res.json({ deleted: true, id: Number(req.params.id) });
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Task Manager running on http://localhost:${PORT}`);
  });
}

module.exports = app;
