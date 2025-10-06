const db = require("../config/db");

// Insert new user
exports.createUser = async (name, email, hashedPassword) => {
    const sql = "INSERT INTO users(name, email, password) VALUES (?, ?, ?)";
    try {
        const [result] = await db.execute(sql, [name, email, hashedPassword]);
        return result;
    } catch (error) {
        throw error;
    }
};

// Find user by email
exports.findUserByEmail = async (email) => {
    const sql = "SELECT id,name, email, password, role FROM users WHERE email = ?";
    try {
        const [rows] = await db.execute(sql, [email]);
        return rows;
    } catch (error) {
        throw error;
    }
};
