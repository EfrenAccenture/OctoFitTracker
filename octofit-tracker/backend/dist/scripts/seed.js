import mongoose from 'mongoose';
import { User } from '../models/user.js';
import { Team } from '../models/team.js';
import { Activity } from '../models/activity.js';
import { Leaderboard } from '../models/leaderboard.js';
import { Workout } from '../models/workout.js';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data.
 */
async function seedDatabase() {
    try {
        await mongoose.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            User.deleteMany({}),
            Team.deleteMany({}),
            Activity.deleteMany({}),
            Leaderboard.deleteMany({}),
            Workout.deleteMany({}),
        ]);
        const users = await User.insertMany([
            { name: 'Maya Chen', email: 'maya.chen@example.com', role: 'captain', fitnessLevel: 'advanced' },
            { name: 'Leo Alvarez', email: 'leo.alvarez@example.com', role: 'member', fitnessLevel: 'intermediate' },
            { name: 'Sara Kim', email: 'sara.kim@example.com', role: 'member', fitnessLevel: 'beginner' },
        ]);
        await Team.insertMany([
            { name: 'North Stars', members: 12, focus: 'endurance', goal: 'Complete a 10K relay' },
            { name: 'Peak Builders', members: 9, focus: 'strength', goal: 'Hit three weekly strength sessions' },
        ]);
        await Activity.insertMany([
            { userId: users[0]._id.toString(), type: 'run', duration: 35, distanceKm: 5.2, notes: 'Morning interval run' },
            { userId: users[1]._id.toString(), type: 'strength', duration: 45, distanceKm: 0, notes: 'Upper body circuit' },
            { userId: users[2]._id.toString(), type: 'yoga', duration: 25, distanceKm: 0, notes: 'Mobility and recovery' },
        ]);
        await Leaderboard.insertMany([
            { userId: users[0]._id.toString(), username: 'Maya Chen', points: 980, rank: 1 },
            { userId: users[1]._id.toString(), username: 'Leo Alvarez', points: 875, rank: 2 },
            { userId: users[2]._id.toString(), username: 'Sara Kim', points: 740, rank: 3 },
        ]);
        await Workout.insertMany([
            { title: 'HIIT Circuit', difficulty: 'intermediate', durationMinutes: 30, focus: 'cardio' },
            { title: 'Recovery Mobility', difficulty: 'beginner', durationMinutes: 20, focus: 'mobility' },
            { title: 'Power Strength', difficulty: 'advanced', durationMinutes: 45, focus: 'strength' },
        ]);
        console.log('Seed the octofit_db database with test data');
        console.log('Database seeding complete');
        await mongoose.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
