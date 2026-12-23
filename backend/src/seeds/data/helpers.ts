import { DataConfidence, IProductImage, StockStatus } from '../../models/catalog/baseProductSchema';

export interface SeedItemInput<TSpecs = Record<string, any>> {
  sku: string;
  name: string;
  brand: string;
  category: string;
  model: string;
  series?: string;
  manufacturer?: string;
  price: number;
  originalPrice?: number;
  warrantyMonths?: number;
  warrantyDescription?: string;
  shortDescription?: string;
  description?: string;
  tags?: string[];
  specifications: TSpecs;
  images?: IProductImage[];
  priceSource?: 'verified_retail' | 'estimated' | 'simulated';
  dataConfidence?: DataConfidence;
}

export const toSlug = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// Tạo dữ liệu thương mại mô phỏng nhất quán dựa trên hash của SKU (không ngẫu nhiên mỗi lần seed)
const deterministicHash = (str: string): number => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
};

export const buildCatalogItem = <TSpecs extends Record<string, any>>(input: SeedItemInput<TSpecs>) => {
  const hash = deterministicHash(input.sku);
  const slug = `${toSlug(input.name)}-${input.sku.toLowerCase()}`;

  const isOnSale = hash % 3 === 0;
  const discountRate = isOnSale ? [5, 8, 10, 12, 15][hash % 5] : 0;
  const originalPrice =
    input.originalPrice && input.originalPrice >= input.price
      ? input.originalPrice
      : isOnSale
      ? Math.round((input.price / (1 - discountRate / 100)) / 10000) * 10000
      : input.price;
  const discountPercentage =
    originalPrice > input.price ? Math.round(((originalPrice - input.price) / originalPrice) * 100) : 0;

  const stockMod = hash % 12;
  const stock = stockMod === 0 ? 0 : stockMod <= 2 ? (hash % 4) + 1 : ((hash % 35) + 5);
  const stockStatus: StockStatus =
    stock === 0 ? 'out_of_stock' : stock <= 5 ? 'low_stock' : 'in_stock';

  const rating = Number((4.3 + ((hash % 8) * 0.1)).toFixed(1));
  const reviewCount = (hash % 85) + 2;
  const soldCount = reviewCount * ((hash % 4) + 2);

  const images = input.images && input.images.length > 0 ? input.images : [];
  const primaryImg = images.find((i) => i.isPrimary)?.url || images[0]?.url || '';

  return {
    id: input.sku.toLowerCase(),
    sku: input.sku,
    slug,
    name: input.name,
    brand: input.brand,
    category: input.category,
    model: input.model,
    series: input.series || input.brand,
    manufacturer: input.manufacturer || input.brand,
    description:
      input.description ||
      `${input.name} chính hãng ${input.brand}. Bảo hành ${input.warrantyMonths || 36} tháng.`,
    shortDescription: input.shortDescription || `${input.name} — ${input.brand}`,

    price: input.price,
    originalPrice,
    discountPercentage,
    currency: 'VND' as const,

    stock,
    stockStatus,
    isAvailable: stock > 0,

    rating: Math.min(5, rating),
    reviewCount,
    soldCount,
    status: 'active' as const,
    isFeatured: hash % 5 === 0,
    isBestSeller: hash % 6 === 0,
    isNewArrival: hash % 7 === 0,
    isOnSale: discountPercentage > 0,

    warrantyMonths: input.warrantyMonths ?? 36,
    warrantyDescription:
      input.warrantyDescription || `Bảo hành chính hãng ${input.warrantyMonths ?? 36} tháng`,

    priceSource: input.priceSource || ('estimated' as const),
    priceVerifiedAt: null,
    sourceUrl: null,
    dataConfidence: input.dataConfidence || ('estimated' as const),

    images,
    thumbnail: primaryImg,
    image: primaryImg,
    imageAlt: input.name,
    imageSource: images.length > 0 ? images[0].source : 'placeholder',

    tags: Array.from(
      new Set([
        input.category.toLowerCase(),
        input.brand.toLowerCase(),
        ...(input.tags || [])
      ])
    ),
    specifications: input.specifications
  };
};
