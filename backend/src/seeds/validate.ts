import dotenv from 'dotenv';
dotenv.config();

import connectDB from '../config/db';
import { CATALOG_MODELS, CatalogCollectionKey } from '../models/catalog/catalogRegistry';

interface ValidationSummary {
  totalProducts: number;
  byCollection: Record<string, number>;
  validCount: number;
  errorCount: number;
  duplicateSkus: string[];
  duplicateSlugs: string[];
  missingImagesCount: number;
  estimatedPriceCount: number;
  incompleteSpecsCount: number;
  errors: string[];
}

const runValidation = async () => {
  try {
    await connectDB();

    const summary: ValidationSummary = {
      totalProducts: 0,
      byCollection: {},
      validCount: 0,
      errorCount: 0,
      duplicateSkus: [],
      duplicateSlugs: [],
      missingImagesCount: 0,
      estimatedPriceCount: 0,
      incompleteSpecsCount: 0,
      errors: []
    };

    const seenSkus = new Set<string>();
    const seenSlugs = new Set<string>();

    for (const [key, Model] of Object.entries(CATALOG_MODELS) as [CatalogCollectionKey, any][]) {
      const docs = await Model.find().lean();
      summary.byCollection[key] = docs.length;
      summary.totalProducts += docs.length;

      for (const doc of docs) {
        let hasError = false;

        if (!doc.sku) {
          hasError = true;
          summary.errors.push(`[${key}] Thiếu SKU ở "${doc.name || doc._id}"`);
        } else if (seenSkus.has(doc.sku)) {
          hasError = true;
          summary.duplicateSkus.push(doc.sku);
        } else {
          seenSkus.add(doc.sku);
        }

        if (!doc.slug) {
          hasError = true;
          summary.errors.push(`[${key}] Thiếu slug ở SKU ${doc.sku}`);
        } else if (seenSlugs.has(`${key}:${doc.slug}`)) {
          hasError = true;
          summary.duplicateSlugs.push(`${key}:${doc.slug}`);
        } else {
          seenSlugs.add(`${key}:${doc.slug}`);
        }

        if (!doc.name || !doc.brand || !doc.category) {
          hasError = true;
          summary.errors.push(`[${key}] Thiếu name/brand/category ở SKU ${doc.sku}`);
        }

        if (typeof doc.price !== 'number' || doc.price <= 0) {
          hasError = true;
          summary.errors.push(`[${key}] Giá không hợp lệ (${doc.price}) ở SKU ${doc.sku}`);
        }

        if (typeof doc.originalPrice !== 'number' || doc.originalPrice < doc.price) {
          hasError = true;
          summary.errors.push(`[${key}] originalPrice < price ở SKU ${doc.sku}`);
        }

        if (typeof doc.rating === 'number' && (doc.rating < 0 || doc.rating > 5)) {
          hasError = true;
          summary.errors.push(`[${key}] rating vượt ngưỡng [0..5] ở SKU ${doc.sku}`);
        }

        if (!doc.specifications || Object.keys(doc.specifications).length === 0) {
          summary.incompleteSpecsCount++;
          summary.errors.push(`[${key}] Thiếu specifications ở SKU ${doc.sku}`);
          hasError = true;
        }

        const primaryUrl = doc.images?.[0]?.url || doc.image || doc.thumbnail;
        if (!primaryUrl || primaryUrl.includes('localhost')) {
          summary.missingImagesCount++;
        }

        if (doc.priceSource === 'estimated' || doc.dataConfidence === 'estimated') {
          summary.estimatedPriceCount++;
        }

        if (hasError) summary.errorCount++;
        else summary.validCount++;
      }
    }

    console.log('\n=== BÁO CÁO KIỂM TRA DỮ LIỆU LIGHTNINGPC V2 ===');
    console.log(`Tổng sản phẩm across 18 collections: ${summary.totalProducts}`);
    console.log('Phân bổ từng collection:', summary.byCollection);
    console.log(`Hợp lệ: ${summary.validCount} | Lỗi: ${summary.errorCount}`);
    console.log(`SKU trùng: ${summary.duplicateSkus.length} | Slug trùng: ${summary.duplicateSlugs.length}`);
    console.log(`Thiếu ảnh chính hãng / đang placeholder: ${summary.missingImagesCount}`);
    console.log(`Giá ước tính (estimated): ${summary.estimatedPriceCount}`);
    console.log(`Thiếu thông số quan trọng: ${summary.incompleteSpecsCount}`);

    if (summary.errors.length > 0) {
      console.log('\n--- Chi tiết lỗi (tối đa 30 dòng đầu) ---');
      summary.errors.slice(0, 30).forEach((e) => console.log(' -', e));
    }

    process.exit(summary.errorCount > 0 ? 1 : 0);
  } catch (err: any) {
    console.error('❌ Lỗi khi chạy validation:', err.message);
    process.exit(1);
  }
};

runValidation();
