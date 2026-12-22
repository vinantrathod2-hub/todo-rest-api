const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON payloads
app.use(bodyParser.json());

// Handle malformed JSON payloads cleanly
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }
  return next(err);
});

// In-memory store for to-do items
const todos = [];
let nextId = 1;

// GET /todos - List all to-do items
app.get('/todos', (req, res) => {
  res.json(todos);
});

// POST /todos - Add a new to-do item
app.post('/todos', (req, res) => {
  const { title, completed = false } = req.body || {};

  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({
      error: 'A non-empty string "title" field is required',
    });
  }

  const newTodo = {
    id: nextId++,
    title: title.trim(),
    completed: Boolean(completed),
  };

  todos.push(newTodo);
  return res.status(201).json(newTodo);
});

// DELETE /todos/:id - Delete a to-do item by ID
app.delete('/todos/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid to-do ID' });
  }

  const index = todos.findIndex((todo) => todo.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `To-do with ID ${id} not found` });
  }

  const [deletedTodo] = todos.splice(index, 1);
  return res.json({
    message: 'To-do deleted successfully',
    todo: deletedTodo,
  });
});

app.listen(PORT, () => {
  console.log(`To-do REST API running at http://localhost:${PORT}`);
});
