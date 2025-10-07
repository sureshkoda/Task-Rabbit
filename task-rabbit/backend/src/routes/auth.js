import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { v4 as uuidv4 } from 'uuid';
import dotenv from 'dotenv';
dotenv.config();
const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'secret';
const COOKIE_NAME = process.env.COOKIE_NAME || 'taskrabbit_token';
const COOKIE_MAX_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days

function sendToken(res, user) {
  const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
  // set httpOnly cookie
  res.cookie(COOKIE_NAME, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', maxAge: COOKIE_MAX_AGE, sameSite: 'lax' });
  return { token, user: { name: user.name, email: user.email, userId: user.userId } };
}

router.post('/register', async (req,res) => {
  const { name, email, password, phone } = req.body;
  if(!name||!email||!password) return res.status(400).json({ error: 'Missing fields' });
  const exists = await User.findOne({ email });
  if(exists) return res.status(400).json({ error: 'Email exists' });
  const hash = await bcrypt.hash(password, 10);
  const user = new User({ name, email, phone, passwordHash: hash, userId: 'user-' + uuidv4().slice(0,8) });
  await user.save();
  res.json(sendToken(res, user));
});

router.post('/login', async (req,res) => {
  const { email, password } = req.body;
  if(!email||!password) return res.status(400).json({ error: 'Missing fields' });
  const user = await User.findOne({ email });
  if(!user) return res.status(400).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if(!ok) return res.status(400).json({ error: 'Invalid credentials' });
  res.json(sendToken(res, user));
});

// Logout - clear cookie
router.post('/logout', (req,res) => {
  res.clearCookie(COOKIE_NAME);
  res.json({ success: true });
});

// Endpoint to get current user from cookie
router.get('/me', async (req,res) => {
  const token = req.cookies?.[COOKIE_NAME] || '';
  if(!token) return res.status(401).json({ error: 'No token' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id).select('-passwordHash');
    if(!user) return res.status(401).json({ error: 'Invalid token' });
    res.json({ user: { name: user.name, email: user.email, userId: user.userId, _id: user._id } });
  } catch(err){
    return res.status(401).json({ error: 'Invalid token' });
  }
});

export default router;
