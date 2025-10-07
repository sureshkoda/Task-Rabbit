import express from 'express';
import Task from '../models/Task.js';
import auth from '../middleware/auth.js';
import { containsAdultContent } from '../utils/validators.js';
const router = express.Router();

router.post('/', auth, async (req,res) => {
  const { title, description, budget, address, timeWindow, phone } = req.body;
  if(containsAdultContent(title + ' ' + description)) return res.status(400).json({ error: 'Adult content not allowed' });
  if(!title||!description||!budget) return res.status(400).json({ error: 'Missing fields' });
  const task = new Task({ title, description, budget, address, timeWindow, phone, poster: req.user.id, currency: 'INR' });
  await task.save();
  res.json(task);
});

router.get('/', async (req,res) => {
  const tasks = await Task.find({ status: 'open' }).populate('poster','name userId');
  res.json(tasks);
});

router.post('/:id/accept', auth, async (req,res) => {
  const task = await Task.findById(req.params.id);
  if(!task || task.status !== 'open') return res.status(400).json({ error: 'Task not available' });
  task.accepter = req.user.id;
  task.status = 'accepted';
  await task.save();
  res.json(task);
});

router.post('/:id/complete', auth, async (req,res) => {
  const task = await Task.findById(req.params.id);
  if(!task) return res.status(404).json({ error: 'Not found' });
  if(task.accepter?.toString() !== req.user.id) return res.status(403).json({ error: 'Not allowed' });
  task.status = 'completed';
  await task.save();
  res.json(task);
});

router.post('/:id/remove', auth, async (req,res) => {
  const task = await Task.findById(req.params.id);
  if(!task) return res.status(404).json({ error: 'Not found' });
  if(task.poster.toString() !== req.user.id) return res.status(403).json({ error: 'Not allowed' });
  task.status = 'removed';
  await task.save();
  res.json({ success: true });
});

export default router;
