import { Router } from 'express';
import { getDiscussions, createThread, postAnswer } from '../controllers/discussion.controller';
import { validateBody } from '../middlewares/validate.middleware';

const router = Router();
router.get('/', getDiscussions);
router.post('/', validateBody(['title', 'category', 'authorName']), createThread);
router.post('/:id/answers', validateBody(['authorName', 'content']), postAnswer);
export default router;
