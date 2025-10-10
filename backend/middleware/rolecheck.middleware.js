exports.isAdmin = (req, res, next) => {
  try {
    // req.user is set by your auth middleware after JWT verification
    const user = req.user;

    if (!user) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    if (user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied: Admins only' });
    }

    next(); // ✅ user is admin, allow the request to continue
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
