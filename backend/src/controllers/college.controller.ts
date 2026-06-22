import { Request, Response, NextFunction } from 'express';
import { College } from '../models/college.model';
import { User } from '../models/user.model';
import { queryCollegesEngine } from '../services/college.service';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';

export const getColleges = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const search = req.query.search as string;
    const location = req.query.location as string;
    const maxFee = req.query.maxFee ? Number(req.query.maxFee) : undefined;
    const minRating = req.query.minRating ? Number(req.query.minRating) : undefined;
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 6;

    const data = await queryCollegesEngine({ search, location, maxFee, minRating, page, limit });
    res.status(200).json(data);
  } catch (err) { next(err); }
};

export const getCollegeById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const college = await College.findById(req.params.id);
    if (!college) return res.status(404).json({ message: 'Target college record index unallocated.' });
    res.status(200).json(college);
  } catch (err) { next(err); }
};

export const toggleSaveCollege = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;
    const collegeId = req.params.id;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User mapping unallocated.' });

    const index = user.savedColleges.indexOf(collegeId as any);
    if (index >= 0) {
      user.savedColleges.splice(index, 1);
    } else {
      user.savedColleges.push(collegeId as any);
    }

    await user.save();
    res.status(200).json({ savedColleges: user.savedColleges });
  } catch (err) { next(err); }
};

export const getSavedColleges = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const user = await User.findById(req.user?.id).populate('savedColleges');
    res.status(200).json(user ? user.savedColleges : []);
  } catch (err) { next(err); }
};
