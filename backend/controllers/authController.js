const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

// Signup Controller - Notice the async keyword placement
const signup = async (req, res) => {
    console.log("Signup route hit");
    console.log("Request body:", req.body);

    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            console.log("Missing name or email or password");
            return res.status(400).json({ error: "Name, email and password are required" });
        }

        // Check if email already exists
        const existingUsers = await User.findUserByEmail(email);
        if (existingUsers.length > 0) {
            console.log("Email already exists:", email);
            return res.status(400).json({ error: "Email already exists" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        console.log("Password hashed successfully");

        // Create user
        const result = await User.createUser(name, email, hashedPassword);
        console.log("User created successfully:", result);

        // Get the inserted user id (depends on your createUser function)
        const userId = result.insertId;

        // Generate JWT
        const token = jwt.sign(
            { id: userId, email, role: 'readonly' },  // default role
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );
        console.log("JWT generated:", token);

        // Return token and user info
        res.status(201).json({
            message: "User registered successfully",
            token,
            user: { id: userId, name, email, role: 'readonly' }
        });

    } catch (error) {
        console.log("Error in signup:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};


// Login Controller
const login = async (req, res) => {
    console.log("Login route hit");
    console.log("Request body:", req.body);

    try {
        const { email, password } = req.body;

        if (!email || !password) {
            console.log("Missing email or password");
            return res.status(400).json({ error: "Email and password are required" });
        }

        // Find user
        const results = await User.findUserByEmail(email);
        if (results.length === 0) {
            console.log("No user found with email:", email);
            return res.status(400).json({ error: "Invalid email or password" });
        }

        const user = results[0];
        console.log("User found:", user);

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log("Password does not match for email:", email);
            return res.status(401).json({ error: "Invalid email or password" });
        }

        console.log("Password matched successfully");

        // Generate JWT
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        console.log("JWT generated:", token);
        res.json({ message: "Login successful", 
            token,
            user: { id:user.id,name: user.name, email: user.email, role: user.role } });
    } catch (error) {
        console.log("Error in login:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// Export using object shorthand
module.exports = {
    signup,
    login
};
