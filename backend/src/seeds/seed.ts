import dotenv from 'dotenv';
dotenv.config();

import connectDB from '../config/db';
import AppConfig from '../models/AppConfig';
import { CATALOG_MODELS, CatalogCollectionKey } from '../models/catalog/catalogRegistry';
import { cpusSeed } from './data/cpus';
import { mainboardsSeed } from './data/mainboards';
import { ramsSeed } from './data/rams';
import { vgasSeed } from './data/vgas';
import { storagesSeed } from './data/storages';
import { psusSeed } from './data/psus';
import { casesSeed } from './data/cases';
import { coolersSeed } from './data/coolers';
import { pcsSeed } from './data/pcs';
import { laptopsSeed } from './data/laptops';
import { monitorsSeed } from './data/monitors';
import { miceSeed } from './data/mice';
import { keyboardsSeed } from './data/keyboards';
import { headsetsSeed } from './data/headsets';
import { controllersSeed } from './data/controllers';
import { chairsSeed } from './data/chairs';
import { desksSeed } from './data/desks';
import { mousepadsSeed } from './data/mousepads';

const SEED_LOADERS: Record<CatalogCollectionKey, any[]> = {
  cpus: cpusSeed,
  mainboards: mainboardsSeed,
  rams: ramsSeed,
  vgas: vgasSeed,
  storages: storagesSeed,
  psus: psusSeed,
  cases: casesSeed,
  coolers: coolersSeed,
  pcs: pcsSeed,
  laptops: laptopsSeed,
  monitors: monitorsSeed,
  mice: miceSeed,
  keyboards: keyboardsSeed,
  headsets: headsetsSeed,
  controllers: controllersSeed,
  chairs: chairsSeed,
  desks: desksSeed,
  mousepads: mousepadsSeed
};

const STOREFRONT_CONFIG_V2 = {
  key: 'storefront',
  builderSlots: [
    { key: 'cpus', label: '1. Bộ vi xử lý (CPU)', required: true, icon: 'Cpu' },
    { key: 'mainboards', label: '2. Bo mạch chủ (Mainboard)', required: true, icon: 'Layers' },
    { key: 'rams', label: '3. Bộ nhớ trong (RAM)', required: true, icon: 'Server' },
    { key: 'vgas', label: '4. Card màn hình (VGA)', required: true, icon: 'Tv' },
    { key: 'storages', label: '5. Ổ cứng SSD', required: true, icon: 'HardDrive' },
    { key: 'psus', label: '6. Nguồn máy tính (PSU)', required: true, icon: 'Zap' },
    { key: 'cases', label: '7. Vỏ máy tính (Case)', required: true, icon: 'Box' },
    { key: 'coolers', label: '8. Tản nhiệt CPU (Cooler)', required: false, icon: 'Fan' },
    { key: 'monitors', label: '9. Màn hình máy tính', required: false, icon: 'Monitor' },
    { key: 'mice', label: '10. Chuột máy tính', required: false, icon: 'Mouse' },
    { key: 'keyboards', label: '11. Bàn phím', required: false, icon: 'Keyboard' },
    { key: 'headsets', label: '12. Tai nghe', required: false, icon: 'Headphones' },
    { key: 'controllers', label: '13. Tay cầm chơi game', required: false, icon: 'Gamepad2' },
    { key: 'chairs', label: '14. Ghế Gaming / Công thái học', required: false, icon: 'Armchair' },
    { key: 'desks', label: '15. Bàn làm việc / Gaming', required: false, icon: 'Table2' },
    { key: 'mousepads', label: '16. Pad di chuột', required: false, icon: 'Square' }
  ],
  priceRanges: [
    { label: 'Tất cả mức giá', min: null, max: null },
    { label: 'Dưới 10 triệu', min: 0, max: 10000000 },
    { label: 'Từ 10 - 20 triệu', min: 10000000, max: 20000000 },
    { label: 'Từ 20 - 35 triệu', min: 20000000, max: 35000000 },
    { label: 'Trên 35 triệu', min: 35000000, max: null }
  ],
  sortOptions: [
    { value: 'default', label: 'Mặc định' },
    { value: 'price_asc', label: 'Giá tăng dần (Thấp -> Cao)' },
    { value: 'price_desc', label: 'Giá giảm dần (Cao -> Thấp)' },
    { value: 'rating_desc', label: 'Đánh giá cao nhất' },
    { value: 'bestseller', label: 'Bán chạy nhất' }
  ]
};

const parseArgs = () => {
  const args = process.argv.slice(2);
  const collectionArg = args.find((a) => a.startsWith('--collection='))?.split('=')[1] as
    | CatalogCollectionKey
    | undefined;
  const dryRun = args.includes('--dry-run');
  return { collectionArg, dryRun };
};

const runSeed = async () => {
  const { collectionArg, dryRun } = parseArgs();

  const keysToSeed: CatalogCollectionKey[] = collectionArg
    ? [collectionArg]
    : (Object.keys(SEED_LOADERS) as CatalogCollectionKey[]);

  try {
    if (!dryRun) {
      await connectDB();
    } else {
      console.log('🧪 Chạy chế độ DRY-RUN (không ghi vào MongoDB)...');
    }

    let totalProcessed = 0;

    for (const key of keysToSeed) {
      const items = SEED_LOADERS[key];
      const Model = CATALOG_MODELS[key];

      if (!items || !Model) {
        console.warn(`⚠️ Bỏ qua "${key}": không tìm thấy dữ liệu hoặc Model.`);
        continue;
      }

      totalProcessed += items.length;
      if (dryRun) {
        console.log(`🧪 [DRY-RUN] ${key}: sẵn sàng upsert ${items.length} bản ghi.`);
        continue;
      }

      const result = await Model.bulkWrite(
        items.map((item) => ({
          updateOne: {
            filter: { sku: item.sku },
            update: { $set: item },
            upsert: true
          }
        }))
      );
      await Model.syncIndexes();

      const skipped = items.length - result.upsertedCount - result.modifiedCount;
      console.log(
        `✅ [${key}] Tổng: ${items.length} | Thêm mới: ${result.upsertedCount} | Cập nhật: ${result.modifiedCount} | Không đổi: ${skipped}`
      );
    }

    if (!dryRun && !collectionArg) {
      await AppConfig.updateOne(
        { key: STOREFRONT_CONFIG_V2.key },
        { $set: STOREFRONT_CONFIG_V2 },
        { upsert: true }
      );
      console.log(`✅ Đã cập nhật AppConfig v2 (${STOREFRONT_CONFIG_V2.builderSlots.length} slot PC Builder)!`);
    }

    console.log(`\n🎉 Hoàn tất xử lý ${totalProcessed} sản phẩm trên ${keysToSeed.length} collection!`);
    process.exit(0);
  } catch (err: any) {
    console.error('❌ Lỗi khi chạy seed v2:', err.message);
    process.exit(1);
  }
};

runSeed();
