import mongoose, { Document, Model, Schema } from 'mongoose';

// 1. Interface thông số kỹ thuật chuẩn hóa cho Linh kiện (phục vụ PC Builder & AI/RAG)
export interface IComponentSpecs {
  vendor?: 'intel' | 'amd' | 'nvidia';
  socket?: string;
  ramType?: 'DDR4' | 'DDR5';
  tdp?: number;
  wattage?: number;
  vram?: string;
  capacity?: string;
  formFactor?: string;
}

// 2. Interface TypeScript cho Linh kiện PC Builder
export interface IComponent extends Document {
  id: string;
  type: string;
  name: string;
  price: number;
  brand: string;
  image: string;
  specs?: IComponentSpecs;
  description?: string;
}

const componentSpecsSchema = new Schema<IComponentSpecs>(
  {
    vendor: { type: String, enum: ['intel', 'amd', 'nvidia'] },
    socket: { type: String, trim: true },
    ramType: { type: String, enum: ['DDR4', 'DDR5'] },
    tdp: { type: Number, min: 0 },
    wattage: { type: Number, min: 0 },
    vram: { type: String, trim: true },
    capacity: { type: String, trim: true },
    formFactor: { type: String, trim: true }
  },
  { _id: false }
);

// 3. Mongoose Schema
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
    },
    specs: {
      type: componentSpecsSchema,
      default: {}
    },
    description: {
      type: String,
      default: '',
      trim: true
    }
  },
  {
    timestamps: true
  }
);

// Index phục vụ lọc nhanh theo loại/giá và tìm kiếm văn bản (hỗ trợ AI Tool Calling & RAG)
componentSchema.index({ type: 1, price: 1 });
componentSchema.index({ name: 'text', brand: 'text', description: 'text' });

export const Component: Model<IComponent> = mongoose.model<IComponent>('Component', componentSchema);
export default Component;
