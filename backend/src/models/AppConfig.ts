import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IBuilderSlotConfig {
  key: string;
  label: string;
  required: boolean;
  icon: string;
}

export interface IPriceRangeConfig {
  label: string;
  min: number | null;
  max: number | null;
}

export interface ISortOptionConfig {
  value: string;
  label: string;
}

export interface IAppConfig extends Document {
  key: string;
  builderSlots: IBuilderSlotConfig[];
  priceRanges: IPriceRangeConfig[];
  sortOptions: ISortOptionConfig[];
}

const appConfigSchema = new Schema<IAppConfig>(
  {
    key: { type: String, required: true, unique: true },
    builderSlots: [
      {
        key: { type: String, required: true },
        label: { type: String, required: true },
        required: { type: Boolean, default: false },
        icon: { type: String, required: true }
      }
    ],
    priceRanges: [
      {
        label: { type: String, required: true },
        min: { type: Number, default: null },
        max: { type: Number, default: null }
      }
    ],
    sortOptions: [
      {
        value: { type: String, required: true },
        label: { type: String, required: true }
      }
    ]
  },
  { timestamps: true }
);

export const AppConfig: Model<IAppConfig> = mongoose.model<IAppConfig>('AppConfig', appConfigSchema);
export default AppConfig;
