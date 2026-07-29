import mongoose, { Schema, type Document } from 'mongoose';

export interface IActivity extends Document {
  userId: string;
  type: string;
  duration: number;
  distanceKm: number;
  notes: string;
}

const activitySchema = new Schema<IActivity>({
  userId: { type: String, required: true },
  type: { type: String, required: true },
  duration: { type: Number, required: true },
  distanceKm: { type: Number, required: true },
  notes: { type: String, required: true },
}, {
  timestamps: true,
});

export const Activity = mongoose.model<IActivity>('Activity', activitySchema);
