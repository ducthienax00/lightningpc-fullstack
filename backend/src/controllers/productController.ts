import { Request, Response } from 'express';
import Product from '../models/Product';
import { CATALOG_MODELS, LaptopModel, PcModel } from '../models/catalog/catalogRegistry';

const buildProductQuery = (params: Record<string, string>) => {
  const { search, brand, minPrice, maxPrice, stockStatus, isOnSale, isFeatured, isBestSeller, minRating, segment } = params;
  const query: any = {};

  if (search) {
    query.name = { $regex: search.trim(), $options: 'i' };
  }

  if (brand && brand !== 'All') {
    const brandList = brand.split(',').map((b) => b.trim());
    query.brand = { $in: brandList.map((b) => new RegExp(`^${b}$`, 'i')) };
  }

  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  if (stockStatus) query.stockStatus = stockStatus;
  if (isOnSale === 'true') query.$or = [{ isOnSale: true }, { isSale: true }];
  if (isFeatured === 'true') query.isFeatured = true;
  if (isBestSeller === 'true') query.isBestSeller = true;
  if (minRating) query.rating = { $gte: Number(minRating) };
  if (segment) query['specifications.segment'] = segment;

  return query;
};

const buildSortOption = (sort?: string): Record<string, 1 | -1> => {
  if (sort === 'price_asc') return { price: 1 };
  if (sort === 'price_desc') return { price: -1 };
  if (sort === 'rating_desc') return { rating: -1 };
  if (sort === 'bestseller') return { soldCount: -1 };
  return { createdAt: -1 };
};

const paginateArray = <T>(items: T[], pageStr?: string, limitStr?: string) => {
  if (!pageStr && !limitStr) {
    return {
      total: items.length,
      count: items.length,
      page: 1,
      totalPages: 1,
      data: items
    };
  }
  const page = Math.max(1, Number(pageStr) || 1);
  const limit = Math.max(1, Math.min(100, Number(limitStr) || 20));
  const start = (page - 1) * limit;
  const paged = items.slice(start, start + limit);
  return {
    total: items.length,
    count: paged.length,
    page,
    totalPages: Math.max(1, Math.ceil(items.length / limit)),
    data: paged
  };
};

// 1. LẤY TẤT CẢ SẢN PHẨM (CẢ PC & LAPTOP) TỪ MONGODB
export const getAllProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const params = req.query as Record<string, string>;
    const query = buildProductQuery(params);
    const sortOption = buildSortOption(params.sort);

    const [v2PcsCount, v2LaptopsCount] = await Promise.all([
      PcModel.estimatedDocumentCount(),
      LaptopModel.estimatedDocumentCount()
    ]);

    let combined: any[];
    if (v2PcsCount > 0 || v2LaptopsCount > 0) {
      const [pcs, laptops] = await Promise.all([
        PcModel.find(query).sort(sortOption).lean(),
        LaptopModel.find(query).sort(sortOption).lean()
      ]);
      combined = [...pcs, ...laptops];
      if (params.sort === 'price_asc') combined.sort((a, b) => a.price - b.price);
      else if (params.sort === 'price_desc') combined.sort((a, b) => b.price - a.price);
    } else {
      combined = await Product.find(query).sort(sortOption).lean();
    }

    const result = paginateArray(combined, params.page, params.limit);
    res.json({ success: true, ...result });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. LẤY DANH SÁCH MÁY PC
export const getPcs = async (req: Request, res: Response): Promise<void> => {
  try {
    const params = req.query as Record<string, string>;
    const query = buildProductQuery(params);
    const sortOption = buildSortOption(params.sort);

    const hasV2 = (await PcModel.estimatedDocumentCount()) > 0;
    const pcs: any[] = hasV2
      ? await PcModel.find(query).sort(sortOption).lean()
      : await Product.find({ ...query, category: 'PC' }).sort(sortOption).lean();

    const result = paginateArray(pcs, params.page, params.limit);
    res.json({ success: true, ...result });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. LẤY DANH SÁCH MẪU LAPTOP
export const getLaptops = async (req: Request, res: Response): Promise<void> => {
  try {
    const params = req.query as Record<string, string>;
    const query = buildProductQuery(params);
    const sortOption = buildSortOption(params.sort);

    const hasV2 = (await LaptopModel.estimatedDocumentCount()) > 0;
    const laptops: any[] = hasV2
      ? await LaptopModel.find(query).sort(sortOption).lean()
      : await Product.find({ ...query, category: 'Laptop' }).sort(sortOption).lean();

    const result = paginateArray(laptops, params.page, params.limit);
    res.json({ success: true, ...result });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 4. LẤY CHI TIẾT 1 SẢN PHẨM THEO ID HOẶC SLUG/SKU TRÊN TOÀN BỘ 18 COLLECTIONS
export const getProductById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const filter = { $or: [{ id }, { slug: id }, { sku: id }] };

    for (const Model of Object.values(CATALOG_MODELS)) {
      const found = await Model.findOne(filter).lean();
      if (found) {
        res.json({ success: true, data: found });
        return;
      }
    }

    const legacy = await Product.findOne({ id }).lean();
    if (!legacy) {
      res.status(404).json({
        success: false,
        message: 'Không tìm thấy sản phẩm này trong cơ sở dữ liệu!'
      });
      return;
    }

    res.json({ success: true, data: legacy });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 5. THÊM SẢN PHẨM MỚI (CREATE - CẦN QUYỀN ADMIN)
export const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const newProductData = {
      id: req.body.id || `custom-${Date.now()}`,
      name: req.body.name,
      price: Number(req.body.price) || 0,
      originalPrice: Number(req.body.originalPrice) || Number(req.body.price) || 0,
      category: req.body.category || 'PC',
      brand: req.body.brand || 'LightningPC',
      image: req.body.image || 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500',
      isSale: Boolean(req.body.isSale),
      rating: Number(req.body.rating) || 5.0,
      cpu: req.body.cpu,
      vga: req.body.vga,
      ram: req.body.ram,
      storage: req.body.storage,
      screen: req.body.screen,
      description: req.body.description
    };

    const created = await Product.create(newProductData);

    res.status(201).json({
      success: true,
      message: 'Thêm sản phẩm mới vào MongoDB thành công!',
      data: created
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 6. CẬP NHẬT SẢN PHẨM (UPDATE - CẦN QUYỀN ADMIN)
export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updated = await Product.findOneAndUpdate({ id }, req.body, {
      new: true,
      runValidators: true
    });

    if (!updated) {
      res.status(404).json({ success: false, message: 'Không tìm thấy sản phẩm để cập nhật!' });
      return;
    }

    res.json({
      success: true,
      message: 'Cập nhật sản phẩm thành công!',
      data: updated
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 7. XÓA SẢN PHẨM (DELETE - CẦN QUYỀN ADMIN)
export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deleted = await Product.findOneAndDelete({ id });

    if (!deleted) {
      res.status(404).json({ success: false, message: 'Không tìm thấy sản phẩm để xóa!' });
      return;
    }

    res.json({
      success: true,
      message: 'Đã xóa sản phẩm khỏi cơ sở dữ liệu MongoDB thành công!',
      id
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
