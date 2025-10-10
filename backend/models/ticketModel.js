const db = require("../config/db");

// Create a new ticket
exports.createTicket = async ({ title, description, image, priority, status, created_by }) => {
  try {
    const sql = `
      INSERT INTO tickets (title, description, image, priority, status, created_by)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    const [result] = await db.execute(sql, [
      title,
      description || null, 
      image || null,       
      priority || 'Low',   // default
      status || 'Open', //default
      created_by
    ]);
    return result; 
  } catch (err) {
    console.error('Error creating ticket:', err);
    throw err;
  }
};
