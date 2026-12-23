import { Request, Response } from 'express';
import Component from '../models/Component';
import AppConfig from '../models/AppConfig';
import SavedBuild from '../models/SavedBuild';
import { AuthRequest } from '../middlewares/authMiddleware';
import {
  BUILDER_CATALOG_KEYS,
  CATALOG_MODELS,
  CatalogCollectionKey,
  SLOT_TO_COLLECTIONS
} from '../models/catalog/catalogRegistry';
import { CompatibilityItemInput, evaluateCompatibilityV2 } from '../seeds/compatibility';

const resolveComponentsByIds = async (
  componentsMap: Record<string, string | null>
): Promise<Record<string, CompatibilityItemInput | null>> => {
  const ids = Object.values(componentsMap).filter((id): id is string => Boolean(id));
  const byId = new Map<string, CompatibilityItemInput>();

  if (ids.length > 0) {
    const v2Docs = await Promise.all(
      BUILDER_CATALOG_KEYS.map((key) =>
        CATALOG_MODELS[key].find({ $or: [{ id: { $in: ids } }, { sku: { $in: ids } }] }).lean()
      )
    );
    v2Docs.flat().forEach((doc: any) => {
      if (doc.id) byId.set(doc.id, doc);
      if (doc.sku) byId.set(doc.sku, doc);
    });

    const missingIds = ids.filter((id) => !byId.has(id));
    if (missingIds.length > 0) {
      const legacyDocs = await Component.find({ id: { $in: missingIds } }).lean();
      legacyDocs.forEach((doc: any) => byId.set(doc.id, doc));
    }
  }

  const resolved: Record<string, CompatibilityItemInput | null> = {};
  Object.entries(componentsMap).forEach(([slot, id]) => {
    resolved[slot] = id ? byId.get(id) || null : null;
  });
  return resolved;
};

// 1. LẤY TOÀN BỘ KHO LINH KIỆN TỪ 16 COLLECTIONS BUILDER (CÓ FALLBACK LEGACY)
export const getAllComponents = async (req: Request, res: Response): Promise<void> => {
  try {
    const grouped: Record<string, any[]> = {};

    const v2Results = await Promise.all(
      BUILDER_CATALOG_KEYS.map(async (key) => ({
        key,
        items: await CATALOG_MODELS[key].find().sort({ price: 1 }).lean()
      }))
    );

    let totalV2 = 0;
    v2Results.forEach(({ key, items }) => {
      if (items.length > 0) {
        grouped[key] = items;
        totalV2 += items.length;
      }
    });

    if (totalV2 === 0) {
      const legacyList = await Component.find().sort({ price: 1 }).lean();
      legacyList.forEach((item) => {
        if (!grouped[item.type]) grouped[item.type] = [];
        grouped[item.type].push(item);
      });
    }

    res.json({
      success: true,
      data: grouped
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. LẤY LINH KIỆN THEO LOẠI VỚI LỌC CHUYÊN BIỆT THEO SPECS & PHÂN TRANG
export const getComponentsByType = async (req: Request, res: Response): Promise<void> => {
  try {
    const type = req.params.type as string;
    const {
      search,
      brand,
      minPrice,
      maxPrice,
      sort,
      socket,
      memoryType,
      vramGb,
      wattage,
      refreshRateHz,
      wireless,
      layout,
      page,
      limit
    } = req.query as Record<string, string>;

    const query: any = {};
    if (search) query.name = { $regex: search.trim(), $options: 'i' };
    if (brand && brand !== 'All') {
      const brandList = brand.split(',').map((b) => b.trim());
      query.brand = { $in: brandList.map((b) => new RegExp(`^${b}$`, 'i')) };
    }
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Bộ lọc chuyên biệt theo specifications
    if (socket) query['specifications.socket'] = socket;
    if (memoryType) query['specifications.memoryType'] = memoryType;
    if (vramGb) query['specifications.vramGb'] = Number(vramGb);
    if (wattage) query['specifications.wattage'] = { $gte: Number(wattage) };
    if (refreshRateHz) query['specifications.refreshRateHz'] = { $gte: Number(refreshRateHz) };
    if (wireless === 'true' || wireless === 'false') query['specifications.wireless'] = wireless === 'true';
    if (layout) query['specifications.layout'] = layout;

    const sortOption: Record<string, 1 | -1> =
      sort === 'price_desc' ? { price: -1 } : sort === 'rating_desc' ? { rating: -1 } : { price: 1 };

    const targetCollections: CatalogCollectionKey[] = SLOT_TO_COLLECTIONS[type] || [];
    let items: any[] = [];

    if (targetCollections.length > 0) {
      const results = await Promise.all(
        targetCollections.map((col) => CATALOG_MODELS[col].find(query).sort(sortOption).lean())
      );
      items = results.flat();
    }

    // Fallback về collection `components` cũ nếu collection v2 chưa được seed
    if (items.length === 0) {
      items = await Component.find({ ...query, type }).sort(sortOption).lean();
    }

    if (sort === 'price_desc') items.sort((a, b) => b.price - a.price);
    else if (sort === 'price_asc' || !sort) items.sort((a, b) => a.price - b.price);

    if (page || limit) {
      const p = Math.max(1, Number(page) || 1);
      const l = Math.max(1, Math.min(100, Number(limit) || 20));
      const paged = items.slice((p - 1) * l, p * l);
      res.json({
        success: true,
        type,
        total: items.length,
        count: paged.length,
        page: p,
        totalPages: Math.max(1, Math.ceil(items.length / l)),
        data: paged
      });
      return;
    }

    res.json({
      success: true,
      type,
      total: items.length,
      data: items
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. KIỂM TRA TƯƠNG THÍCH CẤU HÌNH PC (HỖ TRỢ ĐẦY ĐỦ 6 QUY TẮC V2)
export const validateBuild = async (req: Request, res: Response): Promise<void> => {
  try {
    const { components } = req.body as { components?: Record<string, string | null> };
    if (!components || typeof components !== 'object') {
      res.status(400).json({ success: false, message: 'Vui lòng gửi danh sách mã linh kiện cần kiểm tra.' });
      return;
    }

    const resolved = await resolveComponentsByIds(components);
    const report = evaluateCompatibilityV2(resolved);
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

    const resolved = await resolveComponentsByIds(components);
    const report = evaluateCompatibilityV2(resolved);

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
