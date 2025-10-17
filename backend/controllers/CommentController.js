// controllers/commentsController.js
const Comment = require('../models/commentModel.js');

exports.getComments = async (req, res) => {
  const ticketId = req.params.ticketId;

  try {
    const comments = await Comment.getByTicket(ticketId);
    res.json(comments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.addComment = async (req, res) => {
  const ticketId = req.params.ticketId;
  const { comment } = req.body;
  const userId = req.user.id;

  if (!comment || !comment.trim()) {
    return res.status(400).json({ message: 'Comment cannot be empty' });
  }

  try {
    const newComment = await Comment.create(ticketId, userId, comment);
    res.status(201).json(newComment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};
