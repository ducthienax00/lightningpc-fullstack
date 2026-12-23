// === SCRIPT NẠP DỮ LIỆU TỰ ĐỘNG VÀO MONGODB (SEEDER - UPSERT AN TOÀN) ===
import dotenv from 'dotenv';
dotenv.config();

import connectDB from './config/db';
import Product from './models/Product';
import Component from './models/Component';
import User from './models/User';
import AppConfig from './models/AppConfig';
import bcrypt from 'bcryptjs';
import { enrichComponentData } from './utils/componentSpecs';
import { enrichProductData } from './utils/productEnricher';

import pcs from './data/pcs';
import laptops from './data/laptops';
import components from './data/components';

const DEFAULT_STORE_CONFIG = {
  key: 'storefront',
  builderSlots: [
    { key: 'cpu', label: '1. Bộ vi xử lý (CPU)', required: true, icon: 'Cpu' },
    { key: 'mainboard', label: '2. Bo mạch chủ (Mainboard)', required: true, icon: 'Layers' },
    { key: 'ram', label: '3. Bộ nhớ trong (RAM)', required: true, icon: 'Server' },
    { key: 'vga', label: '4. Card màn hình (VGA)', required: true, icon: 'Tv' },
    { key: 'storage', label: '5. Ổ cứng lưu trữ (SSD / HDD)', required: true, icon: 'HardDrive' },
    { key: 'psu', label: '6. Nguồn máy tính (PSU)', required: true, icon: 'Zap' },
    { key: 'case', label: '7. Vỏ máy tính (Case)', required: true, icon: 'Box' },
    { key: 'cooler', label: '8. Tản nhiệt CPU (Cooler)', required: false, icon: 'Fan' },
    { key: 'monitor', label: '9. Màn hình máy tính', required: false, icon: 'Monitor' },
    { key: 'gear', label: '10. Bàn phím & Chuột (Gear)', required: false, icon: 'Keyboard' },
    { key: 'accessories', label: '11. Tai nghe & Phụ kiện', required: false, icon: 'Headphones' }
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
    { value: 'price_desc', label: 'Giá giảm dần (Cao -> Thấp)' }
  ]
};

const importData = async () => {
  try {
    await connectDB();

    // 1. Upsert tài khoản Admin và Khách Hàng mẫu
    const salt = await bcrypt.genSalt(10);
    const adminPasswordHash = await bcrypt.hash('admin123456', salt);
    const userPasswordHash = await bcrypt.hash('user123456', salt);

    const sampleUsers = [
      {
        name: 'Hoàng Đức Thiện (Admin VIP)',
        email: 'admin@lightningpc.vn',
        password: adminPasswordHash,
        role: 'admin' as const
      },
      {
        name: 'Nguyễn Văn A (Khách Hàng)',
        email: 'user@gmail.com',
        password: userPasswordHash,
        role: 'user' as const
      }
    ];

    await User.bulkWrite(
      sampleUsers.map((u) => ({
        updateOne: {
          filter: { email: u.email },
          update: { $setOnInsert: u },
          upsert: true
        }
      }))
    );
    console.log('✅ Đã đảm bảo tài khoản mẫu Admin (admin@lightningpc.vn) và User (user@gmail.com)!');

    // 2. Chuẩn hóa tags + description và upsert toàn bộ PC & Laptop vào `products`
    const allProducts = [...pcs, ...laptops].map(enrichProductData);
    const productResult = await Product.bulkWrite(
      allProducts.map((p) => ({
        updateOne: {
          filter: { id: p.id },
          update: { $set: p },
          upsert: true
        }
      }))
    );
    await Product.syncIndexes();
    console.log(
      `✅ Products upsert xong (${allProducts.length} bản ghi có tags & description — thêm mới: ${productResult.upsertedCount}, cập nhật: ${productResult.modifiedCount})!`
    );

    // 3. Chuẩn hóa specs + description và upsert toàn bộ 11 nhóm linh kiện vào `components`
    const componentList: ReturnType<typeof enrichComponentData>[] = [];
    Object.entries(components).forEach(([type, items]) => {
      items.forEach((item) => {
        componentList.push(enrichComponentData(type, item));
      });
    });

    const componentResult = await Component.bulkWrite(
      componentList.map((c) => ({
        updateOne: {
          filter: { id: c.id },
          update: { $set: c },
          upsert: true
        }
      }))
    );
    await Component.syncIndexes();
    console.log(
      `✅ Components upsert xong (${componentList.length} linh kiện có specs — thêm mới: ${componentResult.upsertedCount}, cập nhật: ${componentResult.modifiedCount})!`
    );

    // 4. Upsert cấu hình danh mục & bộ lọc cửa hàng vào `appconfigs`
    await AppConfig.updateOne(
      { key: DEFAULT_STORE_CONFIG.key },
      { $set: DEFAULT_STORE_CONFIG },
      { upsert: true }
    );
    console.log('✅ AppConfig (builderSlots, priceRanges, sortOptions) upsert xong!');

    process.exit(0);
  } catch (error: any) {
    console.error(`❌ Lỗi khi nạp dữ liệu: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();

    await Product.deleteMany({});
    await Component.deleteMany({});
    await AppConfig.deleteMany({});
    console.log('⚠️ Đã xóa toàn bộ sản phẩm, linh kiện và cấu hình trong MongoDB!');
    process.exit(0);
  } catch (error: any) {
    console.error(`❌ Lỗi khi xóa dữ liệu: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
