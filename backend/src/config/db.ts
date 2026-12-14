// === KẾT NỐI MONGODB BẰNG MONGOOSE (TYPESCRIPT) ===
import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/lightning_pc_db';
    const conn = await mongoose.connect(mongoUri);
    console.log(`🍃 MongoDB đã kết nối thành công: ${conn.connection.host}/${conn.connection.name}`);
  } catch (error: any) {
    console.error(`❌ Lỗi kết nối MongoDB: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
