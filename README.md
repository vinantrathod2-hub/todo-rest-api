# In-Memory To-Do List REST API

A small REST API built with Express and `body-parser` that stores to-do items in memory and supports `GET`, `POST`, and `DELETE` operations.

## Setup

Requires [Node.js](https://nodejs.org/) (includes `npm`).

```bash
npm install
npm start
```

The server starts on `http://localhost:3000` (override with the `PORT` environment variable).

## Endpoints

| Method | Path         | Description                  |
| ------ | ------------ | ---------------------------- |
| GET    | `/todos`     | Get all to-do items          |
| POST   | `/todos`     | Create a new to-do item      |
| DELETE | `/todos/:id` | Delete a to-do item by ID    |

## Example Requests (`curl`)

```bash
# List all todos
curl http://localhost:3000/todos

# Create a todo
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries"}'

# Delete a todo by ID
curl -X DELETE http://localhost:3000/todos/1
```
