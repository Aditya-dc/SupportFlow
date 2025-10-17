const db = require("../config/db");

class Comment {
  
  // Get all comments for a ticket
  static async getByTicket(ticketId) {
    const [rows] = await db.query(`
      SELECT c.id, c.comment, c.created_at, u.id as user_id, u.name
      FROM comments c
      JOIN users u ON c.user_id = u.id
      WHERE c.ticket_id = ?
      ORDER BY c.created_at ASC
    `, [ticketId]);
    return rows;
  }

  // Add a new comment
  static async create(ticketId, userId, commentText) {
    const [result] = await db.query(`
      INSERT INTO comments (ticket_id, user_id, comment) VALUES (?, ?, ?)
    `, [ticketId, userId, commentText]);

    const [rows] = await db.query(`
      SELECT c.id, c.comment, c.created_at, u.id as user_id, u.name
      FROM comments c
      JOIN users u ON c.user_id = u.id
      WHERE c.id = ?
    `, [result.insertId]);

    return rows[0];
  }
}

module.exports = Comment;
