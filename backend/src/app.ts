import express from 'express';
import cors from 'cors';
import { ENV } from './config/environment';
import { connectDatabase } from './config/database';
import authRoutes from './routes/auth.routes';
import collegeRoutes from './routes/college.routes';
import discussionRoutes from './routes/discussion.routes';
import { errorHandler } from './middlewares/error.middleware';

const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json());

// API Route Mountpoints
app.use('/api/auth', authRoutes);
app.use('/api/colleges', collegeRoutes);
app.use('/api/discussions', discussionRoutes);

app.use(errorHandler);

connectDatabase().then(() => {
  app.listen(ENV.PORT, () => {
    console.log(`🚀 Edge Pipeline operational on port ${ENV.PORT}`);
  });
});
