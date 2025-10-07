import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
const router = express.Router();

// NOTE: This is a stub for Stripe integration. Replace with real Stripe logic and
// ensure you securely store STRIPE_SECRET and set up webhooks following Stripe docs.

router.post('/create-payment-intent', async (req,res) => {
  // expected body: { amount, currency: 'INR', taskId }
  // In production: create PaymentIntent with Stripe and return client_secret to frontend
  const { amount, currency='INR', taskId } = req.body;
  if(!amount || !taskId) return res.status(400).json({ error: 'Missing fields' });
  // Placeholder response
  res.json({ client_secret: 'pi_test_client_secret_placeholder', amount, currency, taskId });
});

// webhook endpoint placeholder
router.post('/webhook', (req,res) => {
  // Use raw body and Stripe signature verification in production
  res.json({ received: true });
});

export default router;
