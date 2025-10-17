const express = require('express');
const router = express.Router();
const ticketController = require('../controllers/TicketController');
const { auth } = require('../middleware/auth.middleware'); 
const { isAdmin } = require('../middleware/rolecheck.middleware');
const multer = require('multer');
const path = require('path');

// Multer setup for file uploads 
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'backend/uploads/tickets/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

// File filter for image validation
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png/;
  const ext = path.extname(file.originalname).toLowerCase();
  const mime = file.mimetype;

  if (allowedTypes.test(ext) && allowedTypes.test(mime)) {
    cb(null, true); 
  } else {
    cb(new Error('Only image files (jpg, jpeg, png) are allowed!'));
  }
};

// Create multer upload instance with limits
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 } // 5MB max
});
// Create a new ticket
router.post('/create', upload.single('image'), auth, ticketController.createTicketController);

// Get all tickets
router.get('/', auth, ticketController.getAllTickets);

// Get unassigned tickets
router.get('/unassigned', auth, isAdmin, ticketController.getUnassignedTickets);

//get stats
router.get('/stats', auth, ticketController.getTicketStatsController);
// Get assigned tickets for user
router.get('/:id/assigned', auth, ticketController.getAssignedTicketsForUser);

// // Get ticket by ID 
router.get('/:id', auth, ticketController.getTicketById);

//Updare ticket status
router.patch('/:id/updatestatus', auth, ticketController.updateStatusController);

// ----------------- Ticket Assignment Routes -----------------

// Assign ticket to a user
router.post('/:id/assign', auth, isAdmin, ticketController.assignTicketController);



module.exports = router;
