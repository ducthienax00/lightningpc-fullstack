import { Request, Response } from 'express';
import Component, { IComponent } from '../models/Component';
import AppConfig from '../models/AppConfig';
import SavedBuild from '../models/SavedBuild';
import { AuthRequest } from '../middlewares/authMiddleware';
import { evaluateBuildCompatibility } from '../utils/compatibilityChecker';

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

// 3. KIỂM TRA TƯƠNG THÍCH CẤU HÌNH PC TRỰC TIẾP TỪ MONGODB (DÙNG CHO WEB & AI AGENT)
export const validateBuild = async (req: Request, res: Response): Promise<void> => {
  try {
    const { components } = req.body as { components?: Record<string, string | null> };
    if (!components || typeof components !== 'object') {
      res.status(400).json({ success: false, message: 'Vui lòng gửi danh sách mã linh kiện cần kiểm tra.' });
      return;
    }

    const ids = Object.values(components).filter((id): id is string => Boolean(id));
    const dbComponents = ids.length > 0 ? await Component.find({ id: { $in: ids } }) : [];
    const byId = new Map<string, IComponent>(dbComponents.map((c) => [c.id, c]));

    const resolved: Record<string, IComponent | null> = {};
    Object.entries(components).forEach(([slot, id]) => {
      resolved[slot] = id ? byId.get(id) || null : null;
    });

    const report = evaluateBuildCompatibility(resolved);
    res.json({
      success: true,
      data: report
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 4. LẤY CẤU HÌNH DANH MỤC & BỘ LỌC TỪ MONGODB
export const getStoreConfig = async (req: Request, res: Response): Promise<void> => {
  try {
    const config = await AppConfig.findOne({ key: 'storefront' });
    if (!config) {
      res.status(404).json({ success: false, message: 'Chưa có cấu hình cửa hàng trong cơ sở dữ liệu.' });
      return;
    }
    res.json({
      success: true,
      data: config
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 5. QUẢN LÝ CẤU HÌNH PC ĐÃ LƯU CỦA NGƯỜI DÙNG
export const getSavedBuilds = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const builds = await SavedBuild.find({ user: req.user?._id }).sort({ createdAt: -1 });
    res.json({
      success: true,
      total: builds.length,
      data: builds
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createSavedBuild = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, components, notes } = req.body as {
      name?: string;
      components?: Record<string, string | null>;
      notes?: string;
    };

    if (!name || !components || typeof components !== 'object') {
      res.status(400).json({ success: false, message: 'Vui lòng nhập tên cấu hình và chọn ít nhất 1 linh kiện.' });
      return;
    }

    const ids = Object.values(components).filter((id): id is string => Boolean(id));
    if (ids.length === 0) {
      res.status(400).json({ success: false, message: 'Vui lòng chọn ít nhất 1 linh kiện trước khi lưu.' });
      return;
    }

    const dbComponents = await Component.find({ id: { $in: ids } });
    const byId = new Map<string, IComponent>(dbComponents.map((c) => [c.id, c]));
    const resolved: Record<string, IComponent | null> = {};
    Object.entries(components).forEach(([slot, id]) => {
      resolved[slot] = id ? byId.get(id) || null : null;
    });

    const report = evaluateBuildCompatibility(resolved);

    const saved = await SavedBuild.create({
      user: req.user?._id,
      name: name.trim(),
      components,
      totalPrice: report.totalPrice,
      estimatedTdp: report.estimatedTdp,
      recommendedPsuWatts: report.recommendedPsuWatts,
      notes: notes?.trim() || ''
    });

    res.status(201).json({
      success: true,
      message: 'Đã lưu cấu hình PC vào tài khoản!',
      data: saved
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteSavedBuild = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const build = await SavedBuild.findOneAndDelete({
      _id: req.params.id,
      user: req.user?._id
    });

    if (!build) {
      res.status(404).json({ success: false, message: 'Không tìm thấy cấu hình đã lưu.' });
      return;
    }

    res.json({
      success: true,
      message: 'Đã xóa cấu hình đã lưu.'
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
