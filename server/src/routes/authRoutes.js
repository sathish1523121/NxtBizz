import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { User, Company } from '../models/index.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
const credentialsSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  email: z.string().trim().email(),
  password: z.string().min(8).max(128),
});

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/',
};

function secrets() {
  if (!process.env.JWT_ACCESS_SECRET || !process.env.JWT_REFRESH_SECRET) {
    throw new Error('JWT access and refresh secrets must be configured');
  }
  return { access: process.env.JWT_ACCESS_SECRET, refresh: process.env.JWT_REFRESH_SECRET };
}

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email, role: user.role, active: user.active, lastLoginAt: user.lastLoginAt };
}

async function issueSession(user, response) {
  const { access, refresh } = secrets();
  const accessToken = jwt.sign({ sub: user.id, role: user.role }, access, { expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || '15m' });
  const refreshToken = jwt.sign({ sub: user.id }, refresh, { expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '7d' });
  user.refreshTokenHash = await bcrypt.hash(refreshToken, 12);
  user.lastLoginAt = new Date();
  await user.save();
  response.cookie('accessToken', accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 });
  response.cookie('refreshToken', refreshToken, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 });
  return { accessToken, user: publicUser(user) };
}

router.post('/register', async (request, response, next) => {
  try {
    const registrationSchema = z.object({
      companyName: z.string().trim().min(2).max(100),
      firstName: z.string().trim().min(1).max(50),
      lastName: z.string().trim().min(1).max(50),
      email: z.string().trim().email(),
      password: z.string().min(8).max(128),
    });
    const input = registrationSchema.parse(request.body);
    const exists = await User.exists({ email: input.email });
    if (exists) return response.status(409).json({ message: 'An account with this email already exists' });
    
    // 1. Create Company
    const company = await Company.create({
      name: input.companyName,
      email: input.email
    });

    // 2. Create User linked to the Company
    const user = await User.create({
      firstName: input.firstName,
      lastName: input.lastName,
      name: `${input.firstName} ${input.lastName}`,
      email: input.email,
      passwordHash: await bcrypt.hash(input.password, 12),
      role: 'Admin',
      companyId: company._id,
      emailVerified: true
    });

    // 3. Set Owner Reference
    company.ownerUserId = user._id;
    await company.save();

    const session = await issueSession(user, response);
    return response.status(201).json(session);
  } catch (error) { return next(error); }
});

router.post('/login', async (request, response, next) => {
  try {
    const input = credentialsSchema.pick({ email: true, password: true }).parse(request.body);
    const user = await User.findOne({ email: input.email }).select('+passwordHash');
    if (!user || !user.active || !(await bcrypt.compare(input.password, user.passwordHash))) {
      return response.status(401).json({ message: 'Invalid email or password' });
    }
    return response.json(await issueSession(user, response));
  } catch (error) { return next(error); }
});

router.post('/refresh', async (request, response, next) => {
  try {
    const token = request.cookies.refreshToken || request.body?.refreshToken;
    if (!token) return response.status(401).json({ message: 'Refresh token required' });
    const { refresh } = secrets();
    const payload = jwt.verify(token, refresh);
    const user = await User.findById(payload.sub).select('+refreshTokenHash');
    if (!user || !user.active || !user.refreshTokenHash || !(await bcrypt.compare(token, user.refreshTokenHash))) {
      return response.status(401).json({ message: 'Invalid refresh token' });
    }
    return response.json(await issueSession(user, response));
  } catch (error) { return next(error); }
});

router.post('/logout', requireAuth, async (request, response, next) => {
  try {
    request.user.refreshTokenHash = null;
    await request.user.save();
    response.clearCookie('accessToken', cookieOptions);
    response.clearCookie('refreshToken', cookieOptions);
    return response.status(204).send();
  } catch (error) { return next(error); }
});

export default router;

