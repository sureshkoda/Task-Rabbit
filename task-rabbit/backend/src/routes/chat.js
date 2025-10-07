import express from 'express';
import ChatMessage from '../models/ChatMessage.js';
const router = express.Router();

router.get('/:taskId', async (req,res) => {
  const msgs = await ChatMessage.find({ task: req.params.taskId }).populate('from','name userId');
  res.json(msgs);
});

export default router;
