import mongoose from 'mongoose';
import { ENV } from '../config/environment';
import { College } from '../models/college.model';
import { Discussion } from '../models/discussion.model';

const mockColleges = [
  {
    name: 'National Institute of Technology (NITX)',
    location: 'Bangalore',
    fees: 120000,
    rating: 4.6,
    overview: 'Premier hub focused on highly automated engineering paradigms.',
    courses: [{ name: 'B.Tech Computer Science', duration: '4 Years', feesPerYear: 120000 }],
    placements: { highestPackage: 52, averagePackage: 14, topRecruiters: ['Google', 'Amazon'] },
    reviews: [{ username: 'Anand K.', rating: 5, comment: 'Excellent high-throughput lab equipment.' }]
  },
  {
    name: 'Metropolitan Engineering University',
    location: 'Mumbai',
    fees: 85000,
    rating: 4.1,
    overview: 'Urban tech accelerator providing strong cross-disciplinary frameworks.',
    courses: [{ name: 'B.Tech Electronics', duration: '4 Years', feesPerYear: 85000 }],
    placements: { highestPackage: 28, averagePackage: 8, topRecruiters: ['TCS', 'Infosys'] },
    reviews: [{ username: 'Sarah M.', rating: 4, comment: 'Exceptional geographic exposure.' }]
  },
  {
    name: 'Apex Institute of Technology',
    location: 'Delhi',
    fees: 210000,
    rating: 4.8,
    overview: 'Globally integrated modern campus layout built around deep industrial data.',
    courses: [{ name: 'B.Tech Data Science', duration: '4 Years', feesPerYear: 210000 }],
    placements: { highestPackage: 64, averagePackage: 19, topRecruiters: ['Microsoft', 'Meta'] },
    reviews: [{ username: 'Rohan S.', rating: 5, comment: 'Unrivaled placement architecture.' }]
  }
];

const mockDiscussions = [
  {
    title: 'Which campus offers optimal systems architectures for AI tracks?',
    category: 'Academics',
    authorName: 'Preet_21',
    answers: [{ authorName: 'Dr. Ramesh', content: 'Apex features dedicated computational servers.' }]
  }
];

const runSeeder = async () => {
  try {
    await mongoose.connect(ENV.MONGO_URI);
    await College.deleteMany({});
    await Discussion.deleteMany({});
    await College.insertMany(mockColleges);
    await Discussion.insertMany(mockDiscussions);
    console.log('✅ Core platform indices populated successfully.');
    process.exit(0);
  } catch (err) {
    console.error('Seeding process fatal fault:', err);
    process.exit(1);
  }
};

runSeeder();
