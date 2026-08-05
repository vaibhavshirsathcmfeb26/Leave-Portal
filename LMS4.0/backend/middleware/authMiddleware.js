// authMiddleware.js
// Middleware means code that runs before route logic.
// Here we check if user is logged in and whether user is admin.

import jwt from 'jsonwebtoken';
import jwtConfig from '../config/jwtConfig.js';

export function verifyToken(req, res, next) {
  // Frontend sends token like this:
  // Authorization: Bearer <token>
  const token = req.headers['authorization'];

  if (!token) {
    return res.status(403).json({ message: 'No token provided' });
  }

  // This supports both "Bearer token" and plain token.
  const tokenStr = token.split(' ')[1] || token;

  jwt.verify(tokenStr, jwtConfig.jwtSecret, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    // Store decoded user details on request object.
    // Other routes can now use req.userId and req.userRole.
    req.userId = decoded.id;
    req.userRole = decoded.role;

    next();
  });
}

export function verifyAdmin(req, res, next) {
  // First verify token, then check role.
  verifyToken(req, res, () => {
    if (req.userRole === 'admin') {
      next();
    } else {
      res.status(403).json({ message: 'Require Admin Role' });
    }
  });
}
