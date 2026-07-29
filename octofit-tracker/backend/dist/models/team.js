import mongoose, { Schema } from 'mongoose';
const teamSchema = new Schema({
    name: { type: String, required: true, unique: true },
    members: { type: Number, required: true },
    focus: { type: String, required: true },
    goal: { type: String, required: true },
}, {
    timestamps: true,
});
export const Team = mongoose.model('Team', teamSchema);
