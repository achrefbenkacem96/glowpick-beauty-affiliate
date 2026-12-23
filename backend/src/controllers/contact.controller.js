import ContactMessage from '../models/ContactMessage.js';

// POST /api/contact
export async function createMessage(req, res, next) {
  try {
    const { name, email, subject, message } = req.body;
    await ContactMessage.create({ name, email, subject, message });
    res.status(201).json({ success: true, message: 'Message received. We reply within two business days.' });
  } catch (err) { next(err); }
}

// GET /api/contact  (admin)
export async function listMessages(_req, res, next) {
  try {
    const data = await ContactMessage.find().sort({ createdAt: -1 }).limit(100).lean();
    res.json({ success: true, data });
  } catch (err) { next(err); }
}
