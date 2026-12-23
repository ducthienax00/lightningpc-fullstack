// === BUILDER SERVICE (DỊCH VỤ GỌI API LINH KIỆN PC BUILDER) ===
import axiosClient from './axiosClient';
import { ComponentItem } from '../types';
import { BuilderComponentConfig } from '../lib/constants';

export interface ComponentQueryParams {
  search?: string;
  brand?: string;
}

export interface ComponentsResponse {
  success: boolean;
  total: number;
  data: ComponentItem[];
}

export interface CompatibilityValidationResponse {
  success: boolean;
  data: {
    compatible: boolean;
    issues: string[];
    estimatedTdp: number;
    recommendedPsuWatts: number;
    totalPrice: number;
  };
}

export interface StoreConfigResponse {
  success: boolean;
  data: {
    key: string;
    builderSlots: BuilderComponentConfig[];
  };
}

export interface SavedBuildItem {
  _id: string;
  name: string;
  components: Record<string, string | null>;
  totalPrice: number;
  estimatedTdp: number;
  recommendedPsuWatts: number;
  createdAt: string;
}

const builderService = {
  /**
   * Lấy toàn bộ kho linh kiện của 11 nhóm
   */
  getAllComponents: (): Promise<ComponentsResponse> => {
    return axiosClient.get('/builder/components');
  },

  /**
   * Lấy danh sách linh kiện theo từng nhóm cụ thể (cpu, vga, ram...)
   */
  getComponentsByType: (type: string, params: ComponentQueryParams = {}): Promise<ComponentsResponse> => {
    return axiosClient.get(`/builder/components/${type}`, { params });
  },

  /**
   * Lấy danh mục slot & cấu hình cửa hàng từ MongoDB
   */
  getStoreConfig: (): Promise<StoreConfigResponse> => {
    return axiosClient.get('/builder/config');
  },

  /**
   * Kiểm tra tương thích cấu hình PC trực tiếp tại Backend (MongoDB specs)
   */
  validateBuild: (components: Record<string, string | null>): Promise<CompatibilityValidationResponse> => {
    return axiosClient.post('/builder/validate', { components });
  },

  /**
   * Lấy danh sách cấu hình PC đã lưu của tài khoản đang đăng nhập
   */
  getSavedBuilds: (): Promise<{ success: boolean; data: SavedBuildItem[] }> => {
    return axiosClient.get('/builder/builds');
  },

  /**
   * Lưu cấu hình PC vào MongoDB theo tài khoản
   */
  createSavedBuild: (payload: {
    name: string;
    components: Record<string, string | null>;
    notes?: string;
  }): Promise<{ success: boolean; message: string; data: SavedBuildItem }> => {
    return axiosClient.post('/builder/builds', payload);
  },

  /**
   * Xóa cấu hình PC đã lưu
   */
  deleteSavedBuild: (id: string): Promise<{ success: boolean; message: string }> => {
    return axiosClient.delete(`/builder/builds/${id}`);
  }
};

export default builderService;
