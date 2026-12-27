// Simple authentication middleware for admin routes
// TODO: Implement proper JWT-based authentication for production

export const verifyAdmin = (req, res, next) => {
  // For now, this is a placeholder
  // In production, implement:
  // 1. JWT token verification
  // 2. Admin role checking
  // 3. Secure session management
  
  // Check for admin authorization header
  const authHeader = req.headers.authorization;
  const adminSecret = process.env.ADMIN_SECRET;

  if (!authHeader || !adminSecret) {
    return res.status(401).json({
      success: false,
      error: 'Unauthorized access'
    });
  }

  // For development, you can use: Authorization: Bearer your-secret-key
  const token = authHeader.split(' ')[1];

  if (token !== adminSecret) {
    return res.status(403).json({
      success: false,
      error: 'Invalid credentials'
    });
  }

  next();
};

export default verifyAdmin;
