import mongoose, { Document, Model, Schema } from 'mongoose';

export interface ISavedBuild extends Document {
  user: mongoose.Types.ObjectId;
  name: string;
  components: Record<string, string | null>;
  totalPrice: number;
  estimatedTdp: number;
  recommendedPsuWatts: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const savedBuildSchema = new Schema<ISavedBuild>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    name: {
      type: String,
      required: [true, 'Vui lòng đặt tên cho cấu hình PC'],
      trim: true
    },
    components: {
      type: Schema.Types.Mixed,
      required: true,
      default: {}
    },
    totalPrice: {
      type: Number,
      required: true,
      min: 0
    },
    estimatedTdp: {
      type: Number,
      default: 0
    },
    recommendedPsuWatts: {
      type: Number,
      default: 0
    },
    notes: {
      type: String,
      default: '',
      trim: true
    }
  },
  { timestamps: true }
);

export const SavedBuild: Model<ISavedBuild> = mongoose.model<ISavedBuild>('SavedBuild', savedBuildSchema);
export default SavedBuild;
