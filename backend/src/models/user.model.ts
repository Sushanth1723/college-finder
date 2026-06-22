import { Schema, model } from 'mongoose';

const userSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  savedColleges: [{ type: Schema.Types.ObjectId, ref: 'College' }]
}, { timestamps: true });

export const User = model('User', userSchema);
