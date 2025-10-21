const express = require('express');
const router = express.Router();
const TodoController = require('../controllers/todo.controller');

router.get('/', TodoController.list);
router.post('/', TodoController.create);
router.get('/:id', TodoController.getById);
router.put('/:id', TodoController.update);
router.delete('/:id', TodoController.remove);

module.exports = router;
