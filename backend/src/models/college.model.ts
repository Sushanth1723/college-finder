import { Schema, model } from 'mongoose';

const courseSchema = new Schema({
  name: { type: String, required: true },
  duration: { type: String, required: true },
  feesPerYear: { type: Number, required: true }
});

const placementSchema = new Schema({
  highestPackage: { type: Number, required: true }, // in LPA
  averagePackage: { type: Number, required: true }, // in LPA
  topRecruiters: [{ type: String }]
});

const reviewSchema = new Schema({
  username: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true }
}, { timestamps: true });

const collegeSchema = new Schema({
  name: { type: String, required: true, unique: true },
  location: { type: String, required: true },
  fees: { type: Number, required: true }, // Base engineering/primary course fee
  rating: { type: Number, required: true, min: 1, max: 5 },
  overview: { type: String, required: true },
  courses: [courseSchema],
  placements: placementSchema,
  reviews: [reviewSchema]
}, { timestamps: true });

// Optimize text queries on college metadata
collegeSchema.index({ name: 'text', location: 'text' });

export const College = model('College', collegeSchema);
