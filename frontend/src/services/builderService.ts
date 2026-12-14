// === BUILDER SERVICE (DỊCH VỤ GỌI API LINH KIỆN PC BUILDER) ===
import axiosClient from './axiosClient';
import { ComponentItem } from '../types';

export interface ComponentQueryParams {
  search?: string;
  brand?: string;
}

export interface ComponentsResponse {
  success: boolean;
  total: number;
  data: ComponentItem[];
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
  }
};

export default builderService;
