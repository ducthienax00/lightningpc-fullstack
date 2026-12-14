import mongoose, { Document, Model, Schema } from 'mongoose';

// 1. Interface TypeScript cho Linh kiện PC Builder
export interface IComponent extends Document {
  id: string;
  type: string;
  name: string;
  price: number;
  brand: string;
  image: string;
}

// 2. Mongoose Schema
const componentSchema: Schema<IComponent> = new Schema(
  {
    id: {
      type: String,
      unique: true,
      required: true
    },
    type: {
      type: String,
      required: [true, 'Vui lòng chọn loại linh kiện (cpu, vga, ram...)'],
      index: true
    },
    name: {
      type: String,
      required: [true, 'Vui lòng nhập tên linh kiện'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Vui lòng nhập giá linh kiện'],
      min: 0
    },
    brand: {
      type: String,
      required: [true, 'Vui lòng nhập thương hiệu linh kiện'],
      trim: true
    },
    image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=300'
    }
  },
  {
    timestamps: true
  }
);

export const Component: Model<IComponent> = mongoose.model<IComponent>('Component', componentSchema);
export default Component;
