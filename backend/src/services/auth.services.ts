import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/user.model';
import { ENV } from '../config/environment';

export const generateSessionToken = (userId: string): string => {
  return jwt.sign({ id: userId }, ENV.JWT_SECRET, { expiresIn: '7d' });
};
