const express = require('express');
const router = express.Router();
const ticketController = require('../controllers/TicketController');
const { auth } = require('../middleware/auth.middleware'); 
const multer = require('multer');
const path = require('path');

// Multer setup for file uploads 
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/tickets/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

// File filter for image validation
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png/;
  const ext = path.extname(file.originalname).toLowerCase();
  const mime = file.mimetype;

  if (allowedTypes.test(ext) && allowedTypes.test(mime)) {
    cb(null, true); // ✅ Accept file
  } else {
    cb(new Error('Only image files (jpg, jpeg, png) are allowed!'));
  }
};

// Create multer upload instance with limits
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB max
});
// Create a new ticket
router.post('/create', upload.single('image'), auth, ticketController.createTicketController);

// // Get all tickets
// router.get('/', auth, ticketController.getAllTicketsController);

// // Get ticket by ID
// router.get('/:id', auth, ticketController.getTicketByIdController);

// // ----------------- Ticket Assignment Routes -----------------

// // Assign ticket to a user
// router.post('/:id/assign', auth, ticketController.assignTicketController);

// // Get assignments for a ticket
// router.get('/:id/assignments', auth, ticketController.getAssignmentsController);

module.exports = router;
