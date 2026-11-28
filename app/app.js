const express = require('express');

const app = express();
app.use(express.json()); // parse JSON request bodies into req.body

const items = [];        // in-memory store; it resets on restart (a real database arrives in Phase 1B)
let nextId = 1;

// Load balancers and container orchestrators call this to ask "are you alive?"
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.get('/items', (req, res) => {
  res.json(items);
});

app.post('/items', (req, res) => {
  const { name } = req.body ?? {};
  if (typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'name is required' });
  }
  const item = { id: nextId++, name: name.trim(), createdAt: new Date().toISOString() };
  items.push(item);
  res.status(201).json(item); // 201 Created, the correct status for a new resource
});

module.exports = app;