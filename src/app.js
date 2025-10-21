const express = require('express');
require('express-async-errors');
const errorMiddleware = require('./middlewares/error.middleware');
const todoRoutes = require('./routes/todo.routes');

const app = express();

app.use(express.json());
app.get('/', (req, res) => res.json({ success: true, data: null, message: 'Todo API running' }));

app.use('/api/v1/todos', todoRoutes);

app.use((req, res) => res.status(404).json({ success: false, data: null, message: 'Not Found' }));

app.use(errorMiddleware);

module.exports = app;
