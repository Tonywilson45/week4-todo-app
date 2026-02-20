const express = require('express');
const cors = require('cors');
const logrequest = require('./Middlewares/logger.js');
const { validateCreate, validateUpdate } = require('./Middlewares/validator.js');
const errorHandler = require('./Middlewares/errorHandler.js');
const app = express();
app.use(express.json());

const corsOptions = { origin: 'http://localhost:5173' };
app.use(cors(corsOptions));
app.use(logrequest);

let todos = [
  { id: 1, task: 'Learn Node.js', completed: false },
  { id: 2, task: 'Build a CRUD API', completed: false }
];

// GET ALL
app.get('/todos', (req, res, next) => {
  res.status(200).json(todos);
});
// GET ACTIVE
app.get('/todos/active', (req, res, next) => {
  try {
    const activeTodos = todos.filter(t => t.completed === false);
  res.status(200).json(activeTodos);
    } catch (error) {
        next(error);
    }   
});

// GET BY ID
app.get('/todos/:id', (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);
  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }
  res.status(200).json(todo);
    } catch (error) {
        next(error);
    }   
});

// POST CREATE
app.post('/todos', validateCreate, (req, res, next) => {
  try {
    const { task, completed } = req.body;
    const newTodo = {
      id: todos.length ? todos[todos.length - 1].id + 1 : 1,
      task,
      completed
    };
    todos.push(newTodo);
    res.status(201).json(newTodo);
  } catch (error) {
    next(error);
  }
});

// PATCH UPDATE
app.patch('/todos/:id', validateUpdate, (req, res, next) => {
 try {
     const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);
  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }
  Object.assign(todo, req.body);
  res.status(200).json(todo);
    } catch (error) {
        next(error);
    }
});

// DELETE
app.delete('/todos/:id', (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
  const initialLength = todos.length;
  todos = todos.filter(t => t.id !== id);
  if (todos.length === initialLength) {
    return res.status(404).json({ message: 'Todo not found' });
  }
  res.status(204).send();
    } catch (error) {
        next(error);
    }   
});

app.get("/", (req, res) => {
  res.send("WEEK4 TODO APP API IS RUNNING");
} );  

// GLOBAL ERROR HANDLER
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});