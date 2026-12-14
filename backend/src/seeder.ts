// === SCRIPT NẠP DỮ LIỆU TỰ ĐỘNG VÀO MONGODB (SEEDER) ===
import dotenv from 'dotenv';
dotenv.config();

import connectDB from './config/db';
import Product from './models/Product';
import Component from './models/Component';
import User from './models/User';
import bcrypt from 'bcryptjs';

import pcs from './data/pcs';
import laptops from './data/laptops';
import components from './data/components';

const importData = async () => {
  try {
    await connectDB();

    // 1. Xóa sạch dữ liệu cũ trong DB
    await Product.deleteMany({});
    await Component.deleteMany({});
    await User.deleteMany({});
    console.log('🧹 Đã dọn dẹp dữ liệu cũ trong MongoDB...');

    // Nạp tài khoản Admin và Khách Hàng mẫu
    const salt = await bcrypt.genSalt(10);
    const adminPasswordHash = await bcrypt.hash('admin123456', salt);
    const userPasswordHash = await bcrypt.hash('user123456', salt);
    await User.insertMany([
      {
        name: 'Hoàng Đức Thiện (Admin VIP)',
        email: 'admin@lightningpc.vn',
        password: adminPasswordHash,
        role: 'admin'
      },
      {
        name: 'Nguyễn Văn A (Khách Hàng)',
        email: 'user@gmail.com',
        password: userPasswordHash,
        role: 'user'
      }
    ]);
    console.log('✅ Đã nạp tài khoản Admin (admin@lightningpc.vn) và User (user@gmail.com) thành công!');

    // 2. Nạp toàn bộ PC và Laptop vào bảng Product
    const allProducts = [...pcs, ...laptops];
    await Product.insertMany(allProducts);
    console.log(`✅ Đã nạp thành công ${allProducts.length} sản phẩm (PC & Laptop) vào MongoDB!`);

    // 3. Nạp toàn bộ kho linh kiện 11 nhóm vào bảng Component
    const componentList: any[] = [];
    Object.entries(components).forEach(([type, items]) => {
      items.forEach((item) => {
        componentList.push({
          ...item,
          type
        });
      });
    });

    await Component.insertMany(componentList);
    console.log(`✅ Đã nạp thành công ${componentList.length} linh kiện PC Builder vào MongoDB!`);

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
    console.log('⚠️ Đã xóa toàn bộ sản phẩm và linh kiện trong MongoDB!');
    process.exit(0);
  } catch (error: any) {
    console.error(`❌ Lỗi khi xóa dữ liệu: ${error.message}`);
    process.exit(1);
  }
};

// Kiểm tra tham số dòng lệnh
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
