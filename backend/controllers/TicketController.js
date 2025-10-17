const TicketModel = require("../models/ticketModel");


exports.getAllTickets = async (req, res) => {
  try {
    const user = req.user;
    const { status, priority, assignee } = req.query;
    const tickets = await TicketModel.allTicket(user, { status, priority, assignee } );
    res.json(tickets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching tickets' });
  }
};

exports.getUnassignedTickets = async (req, res) => {
  try {
    // const user = req.user;
    const tickets = await TicketModel.unassignedTickets();
    res.json(tickets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching tickets' });
  }
};


exports.getAssignedTicketsForUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const tickets = await TicketModel.assignedTicketsForUser(userId);
    res.json(tickets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching tickets' });
  }
};


exports.getTicketById = async (req, res) => {
  const ticketId = req.params.id;

  try {
    const ticket = await TicketModel.findById(ticketId);
    // console.log(ticket); 

    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    // Step: Build full URL for the image
    const baseUrl = `${req.protocol}://${req.get('host')}`; // e.g., http://localhost:5000
    ticket.image = ticket.image ? `${baseUrl}/${ticket.image.replace(/\\/g, '/')}` : null;

    res.json(ticket);
  } catch (error) {
    console.error('Error fetching ticket:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};



// exports.createTicket = async (req, res)
exports.createTicketController = async (req, res) => {
  try {
    const { title, description, status, priority } = req.body;
    // const created_by = 1;
    const created_by = req.user.id; // from auth middleware
    const image = req.file ? `uploads/tickets/${req.file.filename}` : null; // if using multer for uploads

    const result = await TicketModel.createTicket({ title, description, priority, status, created_by, image });

    res.status(201).json({ message: 'Ticket created', ticketId: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Error creating ticket', error: err.message });
  }
};

// ----------------- Ticket Assignment Controllers -----------------
exports.assignTicketController = async (req, res) => {
try {
  const { userId } = req.body;
  const  ticketId = req.params.id;
  const assigned_by = req.user.id;

  const result  = await TicketModel.assignTicket({ ticketId, userId, assigned_by});

   res.status(201).json({ message: 'Ticket assigned', ticketId: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Error assigning ticket', error: err.message });
  }
};

//update ticket status

exports.updateStatusController = async (req, res) => {
try {
  // const { userId } = req.body;
  const  ticketId = req.params.id;
  const { status } = req.body;
  //  console.log('ID:', ticketId, 'Status:', status);


  const result  = await TicketModel.updateTicketStatus(ticketId, status);

   res.status(201).json({ message: 'Ticket status updated', ticketId: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Error updating ticket', error: err.message });
  }
};

exports.getTicketStatsController = async (req, res) => {
  try {
    const { role, id: userId } = req.user;
    const result = await TicketModel.getTicketStats(userId, role);
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching stats' });
  }
};
