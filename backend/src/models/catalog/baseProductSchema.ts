import mongoose, { Model, Schema, SchemaDefinition } from 'mongoose';

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';
export type ProductStatus = 'active' | 'inactive' | 'discontinued';
export type DataConfidence = 'verified' | 'estimated' | 'simulated';

export interface IProductImage {
  url: string;
  alt: string;
  isPrimary: boolean;
  source: string;
}

export interface IBaseCatalogItem<TSpecs = Record<string, unknown>> {
  id: string;
  sku: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  model: string;
  series?: string;
  manufacturer?: string;
  description: string;
  shortDescription?: string;

  // Thương mại & Kho hàng
  price: number;
  originalPrice: number;
  discountPercentage: number;
  currency: 'VND';
  stock: number;
  stockStatus: StockStatus;
  isAvailable: boolean;

  // Đánh giá & Trạng thái
  rating: number;
  reviewCount: number;
  soldCount: number;
  status: ProductStatus;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  isOnSale: boolean;

  // Bảo hành
  warrantyMonths: number;
  warrantyDescription?: string;

  // Nguồn giá & Độ tin cậy
  priceSource: 'verified_retail' | 'estimated' | 'simulated';
  priceVerifiedAt?: Date | null;
  sourceUrl?: string | null;
  dataConfidence: DataConfidence;

  // Hình ảnh (tương thích ngược với field `image` cũ)
  images: IProductImage[];
  thumbnail?: string;
  image?: string;
  imageAlt?: string;
  imageSource?: string;

  // Tìm kiếm & RAG
  tags: string[];
  specifications: TSpecs;

  createdAt: Date;
  updatedAt: Date;
}

const imageSubSchema = new Schema<IProductImage>(
  {
    url: { type: String, required: true, trim: true },
    alt: { type: String, default: '', trim: true },
    isPrimary: { type: Boolean, default: false },
    source: { type: String, default: 'placeholder', trim: true }
  },
  { _id: false }
);

export function createCatalogModel<TSpecs = Record<string, unknown>>(
  modelName: string,
  collectionName: string,
  specsDefinition: SchemaDefinition
): Model<IBaseCatalogItem<TSpecs>> {
  if (mongoose.models[modelName]) {
    return mongoose.models[modelName] as Model<IBaseCatalogItem<TSpecs>>;
  }

  const specsSchema = new Schema(specsDefinition, { _id: false });

  const schema = new Schema<IBaseCatalogItem<TSpecs>>(
    {
      id: { type: String, required: true, unique: true, trim: true },
      sku: { type: String, required: true, unique: true, trim: true },
      slug: { type: String, required: true, unique: true, trim: true },
      name: { type: String, required: true, trim: true },
      brand: { type: String, required: true, trim: true, index: true },
      category: { type: String, required: true, trim: true, index: true },
      model: { type: String, required: true, trim: true },
      series: { type: String, trim: true },
      manufacturer: { type: String, trim: true },
      description: { type: String, default: '', trim: true },
      shortDescription: { type: String, trim: true },

      price: { type: Number, required: true, min: 1, index: true },
      originalPrice: { type: Number, required: true, min: 1 },
      discountPercentage: { type: Number, default: 0, min: 0, max: 100 },
      currency: { type: String, enum: ['VND'], default: 'VND' },

      stock: { type: Number, default: 10, min: 0 },
      stockStatus: {
        type: String,
        enum: ['in_stock', 'low_stock', 'out_of_stock'],
        default: 'in_stock',
        index: true
      },
      isAvailable: { type: Boolean, default: true },

      rating: { type: Number, default: 4.8, min: 0, max: 5 },
      reviewCount: { type: Number, default: 0, min: 0 },
      soldCount: { type: Number, default: 0, min: 0 },
      status: {
        type: String,
        enum: ['active', 'inactive', 'discontinued'],
        default: 'active',
        index: true
      },
      isFeatured: { type: Boolean, default: false, index: true },
      isBestSeller: { type: Boolean, default: false, index: true },
      isNewArrival: { type: Boolean, default: false },
      isOnSale: { type: Boolean, default: false },

      warrantyMonths: { type: Number, default: 36, min: 0 },
      warrantyDescription: { type: String, trim: true },

      priceSource: {
        type: String,
        enum: ['verified_retail', 'estimated', 'simulated'],
        default: 'estimated'
      },
      priceVerifiedAt: { type: Date, default: null },
      sourceUrl: { type: String, default: null },
      dataConfidence: {
        type: String,
        enum: ['verified', 'estimated', 'simulated'],
        default: 'estimated'
      },

      images: { type: [imageSubSchema], default: [] },
      thumbnail: { type: String, default: '' },
      image: { type: String, default: '' },
      imageAlt: { type: String, default: '' },
      imageSource: { type: String, default: 'placeholder' },

      tags: { type: [String], default: [] },
      specifications: { type: specsSchema as any, required: true }
    },
    {
      timestamps: true,
      collection: collectionName
    }
  );

  schema.index({ name: 'text', brand: 'text', description: 'text', tags: 'text' });

  return mongoose.model<IBaseCatalogItem<TSpecs>>(modelName, schema);
}
