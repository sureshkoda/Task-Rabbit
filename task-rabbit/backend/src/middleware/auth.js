import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
export default function(req, res, next){
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace('Bearer ', '');
  if(!token) return res.status(401).json({ error: 'No token' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = decoded;
    next();
  } catch(err){
    return res.status(401).json({ error: 'Invalid token' });
  }
}
