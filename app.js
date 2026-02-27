require('dotenv').config();

const express = require('express');
const cors = require('cors');
const logrequest = require('./Middlewares/logger.js');
const { validateCreate, validateUpdate } = require('./Middlewares/validator.js');
const errorHandler = require('./Middlewares/errorHandler.js');
const connectDB = require('./database/db.js');
const Todo = require('./models/todo.model.js');
const app = express();
app.use(express.json()); // Parse JSON bodies

connectDB();

const corsOptions = { origin: 'http://localhost:5173' };
app.use(cors(corsOptions));
app.use(logrequest);

// GET ALL
app.get('/todos', async(req, res, next) => {
  const todos = await Todo.find();
  res.status(200).json(todos);
});
// GET ACTIVE
app.get('/todos/active', async (req, res, next) => {
  try {
    const activeTodos = await Todo.find({ completed: false });
  res.status(200).json(activeTodos);
    } catch (error) {
        next(error);
    }   
});

app.get('/todos/completed', async (req, res, next) => {
  try {
    const completedTodos = await Todo.find({ completed: true });

  res.status(200).json(completedTodos);
     } catch (error) {
        next(error);
    }
});

// GET BY ID
app.get('/todos/:id', async (req, res, next) => {
  try {

    const todo = await Todo.findById(req.params.id);

  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }
  res.status(200).json(todo);
    } catch (error) {
        next(error);
    }   
});

// POST CREATE
app.post('/todos', validateCreate,  async (req, res, next) => {
const {task, completed} = req.body;
  const newTodo = new Todo({
    task,
    completed
  });
  
  await newTodo.save();
  try {
  res.status(201).json(newTodo); // Echo back
  } catch (error) {
    next(error);
  }
});

// PATCH UPDATE
app.patch('/todos/:id', async (req, res, next) => {
 try {
     
  const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, { 
    new: true,
});
if (!todo) {
  return res.status(404).json({ message: 'Todo not found' });
}
  res.status(200).json(todo);
    } catch (error) {
        next(error);
    }
});

// DELETE
app.delete('/todos/:id', async (req, res, next) => {
  try {
    
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }
  res.status(200).json({ message: 'Todo deleted successfully' });
    } catch (error) {
        next(error);
    }   
});

// GLOBAL ERROR HANDLER
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});