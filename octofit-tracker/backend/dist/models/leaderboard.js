import mongoose, { Schema } from 'mongoose';
const leaderboardSchema = new Schema({
    userId: { type: String, required: true, unique: true },
    username: { type: String, required: true },
    points: { type: Number, required: true },
    rank: { type: Number, required: true },
}, {
    timestamps: true,
});
export const Leaderboard = mongoose.model('Leaderboard', leaderboardSchema);
