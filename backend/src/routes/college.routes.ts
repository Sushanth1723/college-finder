import { Router } from 'express';
import { getColleges, getCollegeById, toggleSaveCollege, getSavedColleges } from '../controllers/college.controller';
import { authenticateToken } from '../middlewares/auth.middleware';

const router = Router();
router.get('/', getColleges);
router.get('/saved', authenticateToken as any, getSavedColleges as any);
router.get('/:id', getCollegeById);
router.post('/:id/save', authenticateToken as any, toggleSaveCollege as any);
export default router;
