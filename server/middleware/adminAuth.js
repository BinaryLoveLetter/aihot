export function requireAdminAuth(req, res, next) {
  const secret = process.env.REFRESH_SECRET;

  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      return res.status(403).json({
        error: 'Admin endpoints are disabled until REFRESH_SECRET is configured'
      });
    }
    return next();
  }

  const auth = req.headers.authorization;
  if (!auth || auth !== `Bearer ${secret}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  next();
}
