const TicketModel = require("../models/ticketModel");

// exports.createTicket = async (req, res)
exports.createTicketController = async (req, res) => {
  try {
    const { title, description, status, priority } = req.body;
    const created_by = 1;
    // const created_by = req.user.id; // from auth middleware
    const image = req.file ? req.file.path : null; // if using multer for uploads

    const result = await TicketModel.createTicket({ title, description, priority, status, created_by, image });

    res.status(201).json({ message: 'Ticket created', ticketId: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Error creating ticket', error: err.message });
  }
};