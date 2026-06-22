import { Request, Response, NextFunction } from 'express';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('💥 Runtime Unhandled Exception:', err.message || err);
  res.status(err.status || 500).json({
    message: err.message || 'Internal pipeline processing failure.'
  });
};
