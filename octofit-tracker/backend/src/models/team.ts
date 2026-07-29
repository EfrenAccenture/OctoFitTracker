import mongoose, { Schema, type Document } from 'mongoose';

export interface ITeam extends Document {
  name: string;
  members: number;
  focus: string;
  goal: string;
}

const teamSchema = new Schema<ITeam>({
  name: { type: String, required: true, unique: true },
  members: { type: Number, required: true },
  focus: { type: String, required: true },
  goal: { type: String, required: true },
}, {
  timestamps: true,
});

export const Team = mongoose.model<ITeam>('Team', teamSchema);
