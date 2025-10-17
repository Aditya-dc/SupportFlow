const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

console.log('Environment check:');
console.log('DB_SERVER:', process.env.DB_SERVER);
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_PASSWORD:', process.env.DB_PASSWORD ? '***' : 'undefined');
console.log('DB_NAME:', process.env.DB_NAME);

const express = require('express');
const cors =  require('cors');
const db = require('./config/db');
const authRoutes = require("./routes/authRoutes");
const userRoutes = require('./routes/userRoutes');
const ticketRoutes = require('./routes/ticketRoutes');
const commentsRoutes = require('./routes/commentRoutes');
// const { auth } = require('./middleware/auth.middleware');
// const { isAdmin } = require('./middleware/rolecheck.middleware');
const app = express();

// app.use(cors());
app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

// Routes
app.use("/auth", authRoutes);

//user routes
app.use('/api/users', userRoutes);

//Ticket routes
app.use('/api/tickets', ticketRoutes);

//coment routes
app.use('/api/comments', commentsRoutes);


//eposing uploads folder to frontend
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/api/dbtest', async (req,res)=>{
    try{
      res.send("Hello World!");
        // const [rows] = await db.query('SELECT NOW() AS now'); // Test query
    // res.json({ dbTime: rows[0].now });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Start server

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
