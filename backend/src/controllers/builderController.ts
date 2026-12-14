import { Request, Response } from 'express';
import Component from '../models/Component';

// 1. LẤY TOÀN BỘ KHO LINH KIỆN (11 NHÓM) TỪ MONGODB
export const getAllComponents = async (req: Request, res: Response): Promise<void> => {
  try {
    const list = await Component.find().sort({ price: 1 });

    // Gom nhóm theo field `type` để giữ nguyên format cấu trúc cho Frontend
    const grouped: Record<string, any[]> = {};
    list.forEach((item) => {
      if (!grouped[item.type]) {
        grouped[item.type] = [];
      }
      grouped[item.type].push(item);
    });

    res.json({
      success: true,
      data: grouped
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. LẤY LINH KIỆN THEO LOẠI (VD: cpu, vga, ram...) TỪ MONGODB VỚI LỌC CỘNG DỒN HÃNG
export const getComponentsByType = async (req: Request, res: Response): Promise<void> => {
  try {
    const type = req.params.type as string;
    const { search, brand } = req.query as { search?: string; brand?: string };

    const query: any = { type };

    if (search) {
      query.name = { $regex: search.trim(), $options: 'i' };
    }

    if (brand && brand !== 'All') {
      const brandList = brand.split(',').map((b) => b.trim());
      query.brand = { $in: brandList.map((b) => new RegExp(`^${b}$`, 'i')) };
    }

    const result = await Component.find(query).sort({ price: 1 });

    res.json({
      success: true,
      type,
      total: result.length,
      data: result
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
