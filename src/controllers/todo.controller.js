const Todo = require('../models/todo.model');
const { success } = require('../utils/response.util');

exports.list = async (req, res) => {
  const todos = await Todo.find();
  return success(res, { data: todos, message: 'Todos fetched' });
};

exports.create = async (req, res) => {
  const todo = await Todo.create(req.body);
  return success(res, { data: todo, status: 201, message: 'Todo created' });
};

exports.getById = async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  if (!todo) { const err = new Error('Not Found'); err.status = 404; throw err; }
  return success(res, { data: todo });
};

exports.update = async (req, res) => {
  const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!todo) { const err = new Error('Not Found'); err.status = 404; throw err; }
  return success(res, { data: todo, message: 'Todo updated' });
};

exports.remove = async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  return success(res, { data: null, message: 'Todo deleted' });
};
