import jwt from 'jsonwebtoken';
import User from '../models/User.js';

function accessSecret() {
  if (!process.env.JWT_ACCESS_SECRET) throw new Error('JWT_ACCESS_SECRET is not configured');
  return process.env.JWT_ACCESS_SECRET;
}

export async function requireAuth(request, response, next) {
  try {
    const bearer = request.headers.authorization?.startsWith('Bearer ')
      ? request.headers.authorization.slice(7)
      : null;
    const token = bearer || request.cookies.accessToken;
    if (!token) return response.status(401).json({ message: 'Authentication required' });

    const payload = jwt.verify(token, accessSecret());
    const user = await User.findById(payload.sub);
    if (!user || !user.active) return response.status(401).json({ message: 'Session is no longer active' });

    request.user = user;
    return next();
  } catch {
    return response.status(401).json({ message: 'Invalid or expired access token' });
  }
}

export function authorize(...roles) {
  return (request, response, next) => {
    if (!roles.includes(request.user.role)) return response.status(403).json({ message: 'Insufficient permissions' });
    return next();
  };
}

