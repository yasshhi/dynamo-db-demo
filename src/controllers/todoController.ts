import { Request, Response } from "express"; // Importing Request and Response types from Express
import { todos } from "../data/todos";
import { Todo } from "../models/todo";

// GET all todos
export const getTodos = (req: Request, res: Response) => {
  res.json(todos);
};

// GET todo by ID - Read
export const getTodoById = (req: Request, res: Response) => {
  const idParam = req.params.id;
  if (!idParam) {
    return res.status(400).json({ message: "ID parameter is required" });
  }
  const id = parseInt(idParam, 10);
  const todo = todos.find(t => t.id === id);
  todo ? res.json(todo) : res.status(404).json({ message: "Todo not found" });
};

// CREATE a new todo
export const createTodo = (req: Request, res: Response) => {
  if (!req.body || !req.body.title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const newTodo: Todo = {
    id: todos.length + 1,
    title: req.body.title,
    completed: false
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
};

// UPDATE a todo
export const updateTodo = (req: Request, res: Response) => {
  const idParam = req.params.id;
  if (!idParam) {
    return res.status(400).json({ message: "ID parameter is required" });
  }
  const id = parseInt(idParam, 10);
  const todo = todos.find(t => t.id === id);

  if (todo) {
    if (req.body.title !== undefined) {
      todo.title = req.body.title;
    }
    if (req.body.completed !== undefined) {
      todo.completed = req.body.completed;
    }
    res.json(todo);
  } else {
    res.status(404).json({ message: "Todo not found" });
  }
};

// DELETE a todo
export const deleteTodo = (req: Request, res: Response) => {
  const idParam = req.params.id;
  if (!idParam) {
    return res.status(400).json({ message: "ID parameter is required" });
  }
  const id = parseInt(idParam, 10);
  const index = todos.findIndex(t => t.id === id);

  if (index !== -1) {
    todos.splice(index, 1); // Remove the todo from the array
    res.json({ message: "Todo deleted" });
  } else {
    res.status(404).json({ message: "Todo not found" });
  }
};

