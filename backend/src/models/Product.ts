import mongoose, { Document, Model, Schema } from 'mongoose';

// 1. Interface TypeScript cho Sản phẩm (PC & Laptop)
export interface IProduct extends Document {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  category: 'PC' | 'Laptop';
  brand: string;
  image: string;
  isSale: boolean;
  rating: number;
  cpu?: string;
  vga?: string;
  ram?: string;
  storage?: string;
  screen?: string;
  description?: string;
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

// 2. Mongoose Schema
const productSchema: Schema<IProduct> = new Schema(
  {
    id: {
      type: String,
      unique: true,
      required: true
    },
    name: {
      type: String,
      required: [true, 'Vui lòng nhập tên sản phẩm'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Vui lòng nhập giá sản phẩm'],
      min: 0
    },
    originalPrice: {
      type: Number,
      default: 0
    },
    category: {
      type: String,
      required: [true, 'Vui lòng chọn danh mục PC hoặc Laptop'],
      enum: ['PC', 'Laptop']
    },
    brand: {
      type: String,
      required: [true, 'Vui lòng nhập thương hiệu sản phẩm'],
      trim: true
    },
    image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500'
    },
    isSale: {
      type: Boolean,
      default: false
    },
    rating: {
      type: Number,
      default: 5.0,
      min: 0,
      max: 5
    },
    cpu: String,
    vga: String,
    ram: String,
    storage: String,
    screen: String,
    description: String,
    tags: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

productSchema.index({ category: 1, price: 1 });
productSchema.index({ name: 'text', brand: 'text', description: 'text', tags: 'text' });

export const Product: Model<IProduct> = mongoose.model<IProduct>('Product', productSchema);
export default Product;
