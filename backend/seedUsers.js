require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/lightning_pc_db';

async function seed() {
  await mongoose.connect(uri);
  const collection = mongoose.connection.collection('users');
  await collection.deleteMany({});

  const salt = await bcrypt.genSalt(10);
  const adminPasswordHash = await bcrypt.hash('admin123456', salt);
  const userPasswordHash = await bcrypt.hash('user123456', salt);

  await collection.insertMany([
    {
      name: 'Hoàng Đức Thiện',
      email: 'admin@lightningpc.vn',
      password: adminPasswordHash,
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      name: 'Admin VIP',
      email: 'admin_vip@lightningpc.vn',
      password: adminPasswordHash,
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      name: 'Nguyễn Văn A (Khách Hàng)',
      email: 'user@gmail.com',
      password: userPasswordHash,
      role: 'user',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      name: 'Khách Hàng Lightning PC',
      email: 'khachhang@lightningpc.vn',
      password: userPasswordHash,
      role: 'user',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ]);

  console.log('SEED_ALL_USERS_OK');
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
