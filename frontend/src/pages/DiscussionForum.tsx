import { Schema, model, Document } from 'mongoose';

export interface IAnswer {
  authorName: string;
  content: string;
  createdAt: Date;
}

export interface IDiscussion extends Document {
  title: string;
  category: string;
  authorName: string;
  content: string;
  answers: IAnswer[];
  createdAt: Date;
}

const AnswerSchema = new Schema<IAnswer>({
  authorName: { type: String, required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const DiscussionSchema = new Schema<IDiscussion>({
  title: { type: String, required: true, trim: true },
  category: { type: String, required: true, index: true },
  authorName: { type: String, required: true },
  content: { type: String, required: true },
  answers: [AnswerSchema],
  createdAt: { type: Date, default: Date.now }
});

export const Discussion = model<IDiscussion>('Discussion', DiscussionSchema);
