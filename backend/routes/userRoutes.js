const express = require('express');
const router = express.Router();
const UserController = require('../controllers/UserController');
const { auth } = require('../middleware/auth.middleware');
const { isAdmin } = require('../middleware/rolecheck.middleware');

// GET all users
router.get('/', auth, isAdmin, UserController.getAllUsers);

//DELETE user by email
router.delete('/:email', auth, isAdmin, UserController.deleteUser);

//Update role of user
router.patch('/role',auth, isAdmin, UserController.updateRole);

module.exports = router;

