import { College } from '../models/college.model';

export const queryCollegesEngine = async (filters: {
  search?: string;
  location?: string;
  maxFee?: number;
  minRating?: number;
  page: number;
  limit: number;
}) => {
  const query: any = {};

  if (filters.search) {
    query.name = { $regex: filters.search, $options: 'i' };
  }
  if (filters.location) {
    query.location = { $regex: filters.location, $options: 'i' };
  }
  if (filters.maxFee) {
    query.fees = { $lte: filters.maxFee };
  }
  if (filters.minRating) {
    query.rating = { $gte: filters.minRating };
  }

  const skip = (filters.page - 1) * filters.limit;
  const docs = await College.find(query).skip(skip).limit(filters.limit).sort({ rating: -1 });
  const total = await College.countDocuments(query);

  return { docs, total, pages: Math.ceil(total / filters.limit) };
};
