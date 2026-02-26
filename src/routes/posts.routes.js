const express = require('express');
const router = express.Router();

// Import controller
const postController = require('../controllers/posts.controller');

// Route using controller
router.get('/', postController.getAllPosts);
router.get('/:id', postController.getPostById);

module.exports = router;

