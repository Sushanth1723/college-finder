import { Discussion } from '../models/discussion.model';

export const fetchAllDiscussions = async () => {
  return await Discussion.find().sort({ updatedAt: -1 });
};

export const createNewThread = async (title: string, category: string, authorName: string) => {
  return await Discussion.create({ title, category, authorName, answers: [] });
};

export const appendAnswerToThread = async (id: string, authorName: string, content: string) => {
  return await Discussion.findByIdAndUpdate(
    id,
    { $push: { answers: { authorName, content } } },
    { new: true }
  );
};
