// === PRODUCT SERVICE (DỊCH VỤ GỌI API SẢN PHẨM) ===
import axiosClient from './axiosClient';
import { Product } from '../types';

export interface ProductQueryParams {
  search?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  page?: number;
  limit?: number;
}

export interface ProductsResponse {
  success: boolean;
  total: number;
  count?: number;
  data: Product[];
}

export interface ProductResponse {
  success: boolean;
  data: Product;
}

const productService = {
  /**
   * Lấy tất cả sản phẩm (cả PC và Laptop) có kèm bộ lọc
   */
  getAllProducts: (params: ProductQueryParams = {}): Promise<ProductsResponse> => {
    return axiosClient.get('/products', { params });
  },

  /**
   * Lấy danh sách máy PC
   */
  getPcs: (params: ProductQueryParams = {}): Promise<ProductsResponse> => {
    return axiosClient.get('/products/pcs', { params });
  },

  /**
   * Lấy danh sách máy Laptop
   */
  getLaptops: (params: ProductQueryParams = {}): Promise<ProductsResponse> => {
    return axiosClient.get('/products/laptops', { params });
  },

  /**
   * Lấy thông tin chi tiết một sản phẩm theo ID
   */
  getProductById: (id: string): Promise<ProductResponse> => {
    return axiosClient.get(`/products/${id}`);
  },

  /**
   * Thêm mới một sản phẩm (Dành cho Admin)
   */
  createProduct: (productData: Partial<Product>): Promise<ProductResponse> => {
    return axiosClient.post('/products', productData);
  },

  /**
   * Cập nhật một sản phẩm (Dành cho Admin)
   */
  updateProduct: (id: string, productData: Partial<Product>): Promise<ProductResponse> => {
    return axiosClient.put(`/products/${id}`, productData);
  },

  /**
   * Xóa một sản phẩm theo ID (Dành cho Admin)
   */
  deleteProduct: (id: string): Promise<{ success: boolean; message: string }> => {
    return axiosClient.delete(`/products/${id}`);
  }
};

export default productService;
