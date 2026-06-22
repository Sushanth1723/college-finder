import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { ENV } from '../config/environment';

export interface AuthenticatedRequest extends Request {
  user?: { id: string };
}

export const authenticateToken = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Access payload omitted.' });

  jwt.verify(token, ENV.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: 'Token mutation detected/expired.' });
    req.user = { id: (decoded as any).id };
    next();
  });
};
