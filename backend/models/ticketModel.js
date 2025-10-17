const db = require("../config/db");

//Get all tickets
exports.allTicket = async (user, filters = {}) => {
  let sql = `
    SELECT 
        t.id,
        t.title,
        t.description,
        t.priority,
        t.status,
        DATE_FORMAT(t.created_at, '%d-%m-%Y') AS created_at,
        u.name AS created_by_name,
        COALESCE(ua.name, 'Unassigned') AS assigned_to_name
    FROM tickets t
    LEFT JOIN users u ON t.created_by = u.id
    LEFT JOIN ticket_assignments ta ON t.id = ta.ticket_id
    LEFT JOIN users ua ON ta.assigned_to = ua.id
  `;

  const params = [];
  const whereClauses = [];

  // Normal users only see their own tickets
  if (user.role !== 'admin') {
    whereClauses.push('t.created_by = ?');
    params.push(user.id);
  }

  // Apply filters if provided
  if (filters.status) {
    whereClauses.push('t.status = ?');
    params.push(filters.status);
  }
  if (filters.priority) {
    whereClauses.push('t.priority = ?');
    params.push(filters.priority);
  }
  if (filters.assignee) {
    whereClauses.push('ua.name = ?');
    params.push(filters.assignee);
  }

  // Combine WHERE clauses
  if (whereClauses.length > 0) {
    sql += ' WHERE ' + whereClauses.join(' AND ');
  }

  // Order by creation date descending
  sql += ' ORDER BY t.created_at DESC';

  try {
    const [rows] = await db.execute(sql, params);
    return rows;
  } catch (error) {
    console.error('Error fetching tickets:', error);
    throw error;
  }
};

//Get unassigned tickets
exports.unassignedTickets = async () => {
  const sql = `
    SELECT
        t.id,
        t.title,
        t.description,
        t.priority,
        t.status,
        DATE_FORMAT(t.created_at, '%d-%m-%Y') AS created_at,
        u.name AS created_by_name,
        COALESCE(ua.name, 'Unassigned') AS assigned_to_name
    FROM tickets t
    LEFT JOIN users u ON t.created_by = u.id
    LEFT JOIN ticket_assignments ta ON t.id = ta.ticket_id
    LEFT JOIN users ua ON ta.assigned_to = ua.id
    WHERE ta.assigned_to IS NULL
       OR ta.ticket_id IS NULL
    ORDER BY t.created_at DESC
  `;

  try {
    const [rows] = await db.execute(sql);
    return rows;
  } catch (error) {
    console.error("Error fetching unassigned tickets:", error);
    throw error;
  }
};

//Get assigned tickets for user using userid
exports.assignedTicketsForUser = async (userId) => {
  const sql = `
    SELECT
        t.id,
        t.title,
        t.status,
        t.priority,
        u.name AS created_by,
        DATE_FORMAT(t.created_at, '%d-%m-%Y') AS created_at,
        ua.name AS assigned_by_name,
        DATE_FORMAT(ta.assigned_at, '%d-%m-%Y') AS assigned_at
    FROM tickets t
    INNER JOIN ticket_assignments ta ON t.id = ta.ticket_id
    INNER JOIN users u ON t.created_by = u.id
    INNER JOIN users ua ON ta.assigned_by = ua.id
    WHERE ta.assigned_to = ?
    ORDER BY ta.assigned_at DESC
  `;

  try {
    const [rows] = await db.execute(sql, [userId]);
    return rows;
  } catch (error) {
    console.error("Error fetching assigned tickets for user:", error);
    throw error;
  }
};

//Get ticket by id
exports.findById = async (ticketId) => {
  // const ticketId = req.params.id;

  const sql = `
    SELECT 
  t.id,
  t.title,
  t.description,
  t.image,
  t.status,
  t.priority,
  COALESCE(u_creator.name, 'Unknown') AS created_by,
  COALESCE(u_assigned.name, 'Unassigned') AS assigned_to,
  DATE_FORMAT(ta.assigned_at, '%d-%m-%Y %h:%i %p') AS assigned_at,
  DATE_FORMAT(ta.completed_at, '%d-%m-%Y %h:%i %p') AS completed_at,
  DATE_FORMAT(t.created_at, '%d-%m-%Y %h:%i %p') AS created_at
FROM tickets t
LEFT JOIN ticket_assignments ta ON t.id = ta.ticket_id
LEFT JOIN users u_assigned ON ta.assigned_to = u_assigned.id  
LEFT JOIN users u_creator ON t.created_by = u_creator.id      
WHERE t.id = ?
  `;

  try {
     const [rows] = await db.execute(sql, [ticketId]);
  return rows[0];
    }
   catch (err) {
    console.error('Error Fetching ticket:', err);
    throw err;
  }
};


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


//Assign ticket

exports.assignTicket = async ({ ticketId, userId, assigned_by }) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    // Insert into assignment table
    const insertSql = `
      INSERT INTO ticket_assignments (ticket_id, assigned_to, assigned_by)
      VALUES (?, ?, ?)
    `;
    await connection.execute(insertSql, [ticketId, userId, assigned_by]);

    // Reuse the same connection for status update
    await exports.updateTicketStatus(ticketId, 'In Progress', connection);

    await connection.commit();
    return { message: 'Ticket assigned and status updated successfully' };
  } catch (err) {
    await connection.rollback();
    console.error('Error assigning ticket:', err);
    throw err;
  } finally {
    connection.release();
  }
};

//update status of the ticket
exports.updateTicketStatus = async (ticketId, status, connection = null) => {
  let ownConnection = false;
  try {
    if (!connection) {
      connection = await db.getConnection();
      await connection.beginTransaction();
      ownConnection = true;
    }

    const updateTicketSql = `UPDATE tickets SET status = ? WHERE id = ?`;
    await connection.execute(updateTicketSql, [status, ticketId]);

    if (status.toLowerCase() === 'resolved' || status.toLowerCase() === 'closed') {
      const updateAssignmentSql = `
        UPDATE ticket_assignments 
        SET completed_at = NOW() 
        WHERE ticket_id = ?`;
      await connection.execute(updateAssignmentSql, [ticketId]);
    }

    if (ownConnection) {
      await connection.commit();
      connection.release();
    }

    return { message: 'Ticket status updated successfully' };

  } catch (err) {
    if (ownConnection) {
      await connection.rollback();
      connection.release();
    }
    console.error('Error updating ticket status:', err);
    throw err;
  }
};


exports.getTicketStats = async(userId, role) => {
  try {
    let query = `
      SELECT 
        COUNT(*) as total,
        SUM(t.status='Open') as open,
        SUM(t.status='In Progress') as inProgress,
        SUM(t.status='Closed') as closed
      FROM tickets t
      LEFT JOIN ticket_assignments ta ON t.id = ta.ticket_id
    `;

    const params = [];

    // Only non-admin users see their own tickets or assigned tickets
    if (role !== 'admin' && role !== 'superadmin') {
      query += ` WHERE t.created_by = ? OR ta.assigned_to = ?`;
      params.push(userId, userId);
    }

    const [rows] = await db.query(query, params);
    const stats = rows[0];

    return {
      total: stats.total || 0,
      open: stats.open || 0,
      inProgress: stats.inProgress || 0,
      closed: stats.closed || 0
    };
  } catch (error) {
    console.error("Error fetching stats:", error);
    throw error;
  }
};
