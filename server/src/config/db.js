import mongoose from 'mongoose';
import { getMongoUri } from './env.js';

try {
  await mongoose.connect(getMongoUri());
  console.log('MongoDB connected');
} catch (error) {
  console.error('MongoDB connection failed:', error.message);
  process.exit(1);
}
