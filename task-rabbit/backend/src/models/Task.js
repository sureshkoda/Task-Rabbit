import mongoose from 'mongoose';
const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  budget: { type: Number, required: true },
  currency: { type: String, default: 'INR' },
  address: { type: String },
  timeWindow: { type: String },
  phone: { type: String },
  poster: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  accepter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  status: { type: String, enum: ['open','accepted','completed','removed'], default: 'open' },
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.model('Task', TaskSchema);
