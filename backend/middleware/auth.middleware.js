const jwt = require('jsonwebtoken');

// Middleware to protect routes
exports.auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (authHeader) {
    // Expecting header like: "Bearer <token>"
    const token = authHeader.split(' ')[1];

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
      if (err) return res.status(403).json({ error: 'Invalid or expired token' });

      req.user = user; // Attach decoded user info to request
      next();
    });
  } else {
    res.status(401).json({ error: 'Authorization header missing' });
  }
};
