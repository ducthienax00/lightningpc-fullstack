// === CÁC HÀM TIỆN ÍCH LỌC & TÌM KIẾM (TYPESCRIPT) ===

export interface FilterQuery {
  search?: string;
  brand?: string;
  minPrice?: string | number;
  maxPrice?: string | number;
  sort?: 'price_asc' | 'price_desc' | string;
}

export const filterProducts = <T extends { name: string; brand: string; price: number }>(
  list: T[],
  query: FilterQuery = {}
): T[] => {
  let result = [...list];
  const { search, brand, minPrice, maxPrice, sort } = query;

  // 1. Tìm kiếm theo tên sản phẩm
  if (search) {
    const keyword = search.toLowerCase().trim();
    result = result.filter((item) => item.name.toLowerCase().includes(keyword));
  }

  // 2. Lọc theo thương hiệu (Brand)
  if (brand && brand !== 'All') {
    const brandList = brand.split(',').map((b) => b.trim().toLowerCase()).filter(Boolean);
    if (brandList.length > 0) {
      result = result.filter((item) => brandList.includes(item.brand.toLowerCase()));
    }
  }

  // 3. Lọc theo khoảng giá
  if (minPrice) {
    result = result.filter((item) => item.price >= Number(minPrice));
  }
  if (maxPrice) {
    result = result.filter((item) => item.price <= Number(maxPrice));
  }

  // 4. Sắp xếp theo giá (Tăng dần / Giảm dần)
  if (sort === 'price_asc') {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === 'price_desc') {
    result.sort((a, b) => b.price - a.price);
  }

  return result;
};

export default filterProducts;
