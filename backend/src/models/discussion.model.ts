import { Schema, model } from 'mongoose';

const answerSchema = new Schema({
  authorName: { type: String, required: true },
  content: { type: String, required: true }
}, { timestamps: true });

const discussionSchema = new Schema({
  title: { type: String, required: true, trim: true },
  category: { type: String, required: true },
  authorName: { type: String, required: true },
  answers: [answerSchema]
}, { timestamps: true });

export const Discussion = model('Discussion', discussionSchema);
