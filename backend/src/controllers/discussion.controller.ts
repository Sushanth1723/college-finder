import { Request, Response, NextFunction } from 'express';
import * as discussionService from '../services/discussion.service';

export const getDiscussions = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const list = await discussionService.fetchAllDiscussions();
    res.status(200).json(list);
  } catch (err) { next(err); }
};

export const createThread = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, category, authorName } = req.body;
    const thread = await discussionService.createNewThread(title, category, authorName);
    res.status(201).json(thread);
  } catch (err) { next(err); }
};

export const postAnswer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { authorName, content } = req.body;
    const updated = await discussionService.appendAnswerToThread(req.params.id, authorName, content);
    res.status(200).json(updated);
  } catch (err) { next(err); }
};
