import mongoose from 'mongoose';
import { ENV } from './environment';

export const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(ENV.MONGO_URI);
    console.log('📦 Database engine successfully mounted.');
  } catch (error) {
    console.error('❌ Database mounting failure:', error);
    process.exit(1);
  }
};
