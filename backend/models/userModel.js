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

// Fetching all the users
exports.alluser = async () =>{
    const sql = "SELECT id, name, email, role From users";
    try{
         const [rows] = await db.execute(sql);
        return rows;
    } catch (error) {
        throw error;
    }
    
};

//Delete user
exports.deleteUserByEmail = async (email) =>{
    const sql = "Delete From users WHERE email =?";
    try{
          await db.execute(sql, [email]);
    
    } catch (error) {
        throw error;
    }
    
};

exports.updateRoleofUser = async (email,role) =>{
    const sql = "UPDATE users SET role = ? WHERE email = ?";
    try{
          await db.execute(sql, [role, email]);
    
    } catch (error) {
        throw error;
    }
    
};
