import { Request, Response } from 'express';
import Product, { IProduct } from '../models/Product';

// 1. LẤY TẤT CẢ SẢN PHẨM (CẢ PC & LAPTOP) TỪ MONGODB
export const getAllProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { search, brand, minPrice, maxPrice, sort } = req.query as Record<string, string>;

    const query: any = {};

    // Tìm kiếm theo tên
    if (search) {
      query.name = { $regex: search.trim(), $options: 'i' };
    }

    // Lọc theo thương hiệu (hỗ trợ nhiều hãng cách nhau bằng dấu phẩy)
    if (brand && brand !== 'All') {
      const brandList = brand.split(',').map((b) => b.trim());
      query.brand = { $in: brandList.map((b) => new RegExp(`^${b}$`, 'i')) };
    }

    // Lọc theo khoảng giá
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Sắp xếp
    let sortOption: any = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    if (sort === 'price_desc') sortOption = { price: -1 };

    const products = await Product.find(query).sort(sortOption);

    res.json({
      success: true,
      total: products.length,
      data: products
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. LẤY DANH SÁCH MÁY PC
export const getPcs = async (req: Request, res: Response): Promise<void> => {
  try {
    const { search, brand, minPrice, maxPrice, sort } = req.query as Record<string, string>;
    const query: any = { category: 'PC' };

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

    let sortOption: any = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    if (sort === 'price_desc') sortOption = { price: -1 };

    const pcs = await Product.find(query).sort(sortOption);
    res.json({ success: true, total: pcs.length, data: pcs });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. LẤY DANH SÁCH MẪU LAPTOP
export const getLaptops = async (req: Request, res: Response): Promise<void> => {
  try {
    const { search, brand, minPrice, maxPrice, sort } = req.query as Record<string, string>;
    const query: any = { category: 'Laptop' };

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

    let sortOption: any = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    if (sort === 'price_desc') sortOption = { price: -1 };

    const laptops = await Product.find(query).sort(sortOption);
    res.json({ success: true, total: laptops.length, data: laptops });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 4. LẤY CHI TIẾT 1 SẢN PHẨM THEO ID
export const getProductById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const product = await Product.findOne({ id });

    if (!product) {
      res.status(404).json({
        success: false,
        message: 'Không tìm thấy sản phẩm này trong cơ sở dữ liệu!'
      });
      return;
    }

    res.json({
      success: true,
      data: product
    });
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
