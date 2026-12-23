interface RawProduct {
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
}

export const enrichProductData = (product: RawProduct): RawProduct => {
  const text = `${product.name} ${product.cpu || ''} ${product.vga || ''} ${product.ram || ''}`.toUpperCase();
  const tags = new Set<string>(product.tags || []);

  tags.add(product.category.toLowerCase());
  tags.add(product.brand.toLowerCase());

  if (/RTX|GTX|RX\s*\d|GAMING|ROG|TUF|LEGION|PREDATOR|NITRO/.test(text)) {
    tags.add('gaming');
  }
  if (/ULTRA|AI|NPU|RTX\s*40[789]0|RTX\s*50|32GB|64GB|ĐỒ HỌA|WORKSTATION/.test(text)) {
    tags.add('ai-ml');
    tags.add('do-hoa');
  }
  if (/VĂN PHÒNG|OFFICE|MINI|ZENBOOK|MACBOOK|THINKPAD|VIVOBOOK|MODERN/.test(text)) {
    tags.add('van-phong');
  }
  if (product.price <= 18000000) {
    tags.add('tam-trung');
  } else if (product.price >= 35000000) {
    tags.add('cao-cap');
  }

  const specsSummary = [product.cpu, product.vga, product.ram, product.storage, product.screen]
    .filter(Boolean)
    .join(' | ');

  const description =
    product.description ||
    `${product.name} (${product.category} chính hãng ${product.brand}). Cấu hình: ${specsSummary || 'Tiêu chuẩn'}.`;

  return {
    ...product,
    tags: Array.from(tags),
    description
  };
};
