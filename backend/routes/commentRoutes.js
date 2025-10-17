// routes/comments.js
const express = require('express');
const router = express.Router();
const CommentController = require('../controllers/CommentController');
const { auth } = require('../middleware/auth.middleware'); 

router.get('/:ticketId', auth, CommentController.getComments);
router.post('/:ticketId', auth, CommentController.addComment);

module.exports = router;
