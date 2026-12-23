import mongoose from 'mongoose';

const contactMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, lowercase: true, trim: true, match: [/^\S+@\S+\.\S+$/, 'Invalid email'] },
    subject: { type: String, required: true, trim: true, maxlength: 160 },
    message: { type: String, required: true, trim: true, minlength: 10, maxlength: 4000 },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model('ContactMessage', contactMessageSchema);
