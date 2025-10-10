const UserModel = require("../models/userModel");

exports.getAllUsers = async (req, res) => {
  try {
    const users = await UserModel.alluser();
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching users' });
  }
};

exports.deleteUser = async (req, res) => {
  const { email } = req.params; 
  try {
    await UserModel.deleteUserByEmail(email); 
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete user' });
  }
};

exports.updateRole = async (req, res) => {
  const { email, role } = req.body; 
  try {
    await UserModel.updateRoleofUser(email, role); 
    res.json({ message: 'User role updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update user role' });
  }
};