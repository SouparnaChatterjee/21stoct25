const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  done: { type: Boolean, default: false },
  user: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Todo', todoSchema);
