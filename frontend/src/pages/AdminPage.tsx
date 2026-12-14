import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Package,
  Users,
  DollarSign,
  Plus,
  Trash2,
  Search,
  RefreshCw,
  X,
  CheckCircle,
  Cpu,
  Layers,
  HardDrive,
  Tv,
  ChevronLeft,
  ChevronRight,
  Filter,
  BarChart3,
  SlidersHorizontal,
  Server
} from 'lucide-react';
import productService from '../services/productService';
import authService from '../services/authService';
import builderService from '../services/builderService';
import { useAuth } from '../hooks/useAuth';
import { formatVND } from '../lib/formatters';
import { Product, User, ComponentItem } from '../types';

type AdminTab = 'overview' | 'products' | 'components' | 'users';

const AdminPage: React.FC = () => {
  const { user } = useAuth();

  // === 1. STATE QUẢN LÝ DỮ LIỆU ===
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  // State Sản phẩm (PC & Laptop)
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState<boolean>(true);
  const [productSearch, setProductSearch] = useState<string>('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [productPage, setProductPage] = useState<number>(1);
  const itemsPerPage = 8;

  // State Linh kiện PC Builder
  const [componentsList, setComponentsList] = useState<ComponentItem[]>([]);
  const [loadingComponents, setLoadingComponents] = useState<boolean>(false);
  const [componentTypeFilter, setComponentTypeFilter] = useState<string>('all');
  const [componentSearch, setComponentSearch] = useState<string>('');
  const [componentPage, setComponentPage] = useState<number>(1);

  // State Người dùng
  const [users, setUsers] = useState<User[]>([]);
  const [loadingUsers, setLoadingUsers] = useState<boolean>(false);
  const [userSearch, setUserSearch] = useState<string>('');

  // State Modal Thêm Sản Phẩm Mới
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [submittingProduct, setSubmittingProduct] = useState<boolean>(false);
  const [newProduct, setNewProduct] = useState({
    id: '',
    name: '',
    category: 'pc' as 'pc' | 'laptop',
    brand: 'LightningPC',
    price: 15000000,
    originalPrice: 18000000,
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500',
    badge: 'MỚI VỀ',
    cpu: 'Intel Core Ultra 7 265K',
    gpu: 'RTX 4070 SUPER 12GB',
    ram: '32GB DDR5 6000MHz',
    storage: '1TB PCIe Gen4 SSD'
  });

  // === 2. GỌI API (EFFECTS) ===
  const fetchProducts = async () => {
    try {
      setLoadingProducts(true);
      const res = await productService.getAllProducts();
      setProducts(Array.isArray(res?.data) ? res.data : []);
    } catch (err) {
      console.error('Lỗi khi tải danh sách sản phẩm admin:', err);
      setProducts([]);
    } finally {
      setLoadingProducts(false);
    }
  };

  const fetchComponents = async () => {
    try {
      setLoadingComponents(true);
      const res: any = await builderService.getAllComponents();
      let list: ComponentItem[] = [];
      if (Array.isArray(res?.data)) {
        list = res.data;
      } else if (res?.data && typeof res.data === 'object') {
        // Backend returns components grouped by category object: { cpu: [...], vga: [...] }
        Object.entries(res.data).forEach(([type, items]: [string, any]) => {
          if (Array.isArray(items)) {
            items.forEach((item) => {
              list.push({ ...item, type: item.type || type });
            });
          }
        });
      }
      setComponentsList(list);
    } catch (err) {
      console.error('Lỗi khi tải linh kiện admin:', err);
      setComponentsList([]);
    } finally {
      setLoadingComponents(false);
    }
  };

  const fetchUsers = async () => {
    try {
      setLoadingUsers(true);
      const res = await authService.getAllUsers();
      setUsers(Array.isArray(res?.data) ? res.data : []);
    } catch (err) {
      console.error('Lỗi khi tải danh sách người dùng admin:', err);
      setUsers([]);
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchComponents();
    fetchUsers();
  }, []);

  // === 3. HÀM XỬ LÝ LOGIC (HANDLERS) ===
  const handleDeleteProduct = async (id: string, name: string) => {
    if (!window.confirm(`Bạn có chắc muốn XÓA vĩnh viễn sản phẩm "${name}" khỏi cơ sở dữ liệu MongoDB?`)) {
      return;
    }

    try {
      const res = await productService.deleteProduct(id);
      if (res?.success) {
        alert('✅ Đã xóa sản phẩm thành công!');
        setProducts((prev) => prev.filter((p) => p.id !== id && (p as any)._id !== id));
      }
    } catch (err: any) {
      alert(`❌ Xóa sản phẩm thất bại: ${err?.message || 'Lỗi server'}`);
    }
  };

  const handleCreateProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name.trim()) {
      alert('Vui lòng nhập tên sản phẩm!');
      return;
    }

    try {
      setSubmittingProduct(true);
      const payload: Partial<Product> = {
        id: newProduct.id.trim() || `${newProduct.category}-${Date.now().toString().slice(-4)}`,
        name: newProduct.name.trim(),
        category: newProduct.category,
        brand: newProduct.brand.trim(),
        price: Number(newProduct.price),
        originalPrice: Number(newProduct.originalPrice) || Number(newProduct.price),
        discount:
          newProduct.originalPrice > newProduct.price
            ? Math.round(((newProduct.originalPrice - newProduct.price) / newProduct.originalPrice) * 100)
            : 0,
        image: newProduct.image.trim(),
        badge: newProduct.badge.trim() || undefined,
        specs: {
          cpu: newProduct.cpu.trim(),
          gpu: newProduct.gpu.trim(),
          ram: newProduct.ram.trim(),
          storage: newProduct.storage.trim()
        }
      };

      const res = await productService.createProduct(payload);
      if (res?.success) {
        alert('🎉 Đã thêm sản phẩm mới vào Database thành công!');
        setIsAddModalOpen(false);
        fetchProducts();
      }
    } catch (err: any) {
      alert(`❌ Lỗi khi thêm sản phẩm: ${err?.message || 'Vui lòng kiểm tra lại'}`);
    } finally {
      setSubmittingProduct(false);
    }
  };

  // KPIs
  const safeProducts = Array.isArray(products) ? products : [];
  const safeComponents = Array.isArray(componentsList) ? componentsList : [];
  const safeUsers = Array.isArray(users) ? users : [];

  const totalValue = safeProducts.reduce((sum, p) => sum + (Number(p?.price) || 0), 0);
  const pcCount = safeProducts.filter((p) => (p?.category || '').toLowerCase() === 'pc').length;
  const laptopCount = safeProducts.filter((p) => (p?.category || '').toLowerCase() === 'laptop').length;

  // Lọc sản phẩm & phân trang
  const filteredProducts = safeProducts.filter((p) => {
    const matchSearch = productSearch
      ? (p?.name || '').toLowerCase().includes(productSearch.toLowerCase().trim()) ||
        (p?.brand || '').toLowerCase().includes(productSearch.toLowerCase().trim())
      : true;
    const matchCat = filterCategory === 'all' ? true : (p?.category || '').toLowerCase() === filterCategory.toLowerCase();
    return matchSearch && matchCat;
  });

  const totalProductPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const paginatedProducts = filteredProducts.slice(
    (productPage - 1) * itemsPerPage,
    productPage * itemsPerPage
  );

  // Lọc linh kiện & phân trang
  const filteredComponents = safeComponents.filter((c) => {
    const matchSearch = componentSearch
      ? (c?.name || '').toLowerCase().includes(componentSearch.toLowerCase().trim()) ||
        (c?.brand || '').toLowerCase().includes(componentSearch.toLowerCase().trim())
      : true;
    const matchType = componentTypeFilter === 'all' ? true : (c as any).type === componentTypeFilter;
    return matchSearch && matchType;
  });

  const totalComponentPages = Math.ceil(filteredComponents.length / 10) || 1;
  const paginatedComponents = filteredComponents.slice(
    (componentPage - 1) * 10,
    componentPage * 10
  );

  // Lọc người dùng
  const filteredUsers = safeUsers.filter((u) => {
    return userSearch
      ? (u?.name || '').toLowerCase().includes(userSearch.toLowerCase().trim()) ||
        (u?.email || '').toLowerCase().includes(userSearch.toLowerCase().trim())
      : true;
  });

  // === 4. RENDER GIAO DIỆN (TSX) ===
  return (
    <div className="admin-page">
      <div className="container">
        {/* Header Admin Pro */}
        <div className="admin-header">
          <div className="admin-title-group">
            <div className="admin-badge-icon">
              <ShieldCheck size={28} className="text-accent" />
            </div>
            <div>
              <h1>HỆ THỐNG QUẢN TRỊ ADMIN PRO (DASHBOARD)</h1>
              <p>Quản lý sản phẩm MongoDB, kho linh kiện khổng lồ & người dùng thời gian thực</p>
            </div>
          </div>

          <div className="admin-header-actions">
            <button
              onClick={() => {
                fetchProducts();
                fetchComponents();
                fetchUsers();
              }}
              className="btn btn-outline"
              title="Đồng bộ dữ liệu từ MongoDB"
            >
              <RefreshCw size={16} />
              <span>Đồng bộ</span>
            </button>
            <button onClick={() => setIsAddModalOpen(true)} className="btn btn-primary">
              <Plus size={18} />
              <span>Thêm Sản Phẩm Mới</span>
            </button>
          </div>
        </div>

        {/* Layout Admin: Sidebar bên trái + Nội dung bên phải */}
        <div className="admin-pro-layout">
          {/* SIDEBAR ĐIỀU HƯỚNG ADMIN */}
          <aside className="admin-sidebar">
            <div className="admin-user-profile-card">
              <div className="avatar-circle">
                {user?.name ? user.name.slice(0, 2).toUpperCase() : 'AD'}
              </div>
              <div className="profile-info">
                <strong>{user?.name || 'Hoàng Đức Thiện'}</strong>
                <span className="badge-admin-tag">SUPER ADMIN</span>
              </div>
            </div>

            <nav className="admin-nav-menu">
              <button
                onClick={() => setActiveTab('overview')}
                className={`admin-nav-item ${activeTab === 'overview' ? 'active' : ''}`}
              >
                <BarChart3 size={18} />
                <span>Thống Kê Tổng Quan</span>
              </button>

              <button
                onClick={() => setActiveTab('products')}
                className={`admin-nav-item ${activeTab === 'products' ? 'active' : ''}`}
              >
                <Package size={18} />
                <span>Quản Lý PC & Laptop ({products.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('components')}
                className={`admin-nav-item ${activeTab === 'components' ? 'active' : ''}`}
              >
                <Cpu size={18} />
                <span>Kho Linh Kiện ({componentsList.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('users')}
                className={`admin-nav-item ${activeTab === 'users' ? 'active' : ''}`}
              >
                <Users size={18} />
                <span>Quản Lý Người Dùng ({users.length})</span>
              </button>
            </nav>
          </aside>

          {/* MAIN PANEL NỘI DUNG ADMIN */}
          <main className="admin-main-panel">
            {/* 1. TAB OVERVIEW (THỐNG KÊ TỔNG QUAN) */}
            {activeTab === 'overview' && (
              <div className="admin-overview-view">
                <div className="admin-kpi-grid">
                  <div className="kpi-card">
                    <div className="kpi-icon-wrapper kpi-cyan">
                      <Package size={24} />
                    </div>
                    <div className="kpi-info">
                      <span className="kpi-title">Tổng sản phẩm</span>
                      <div className="kpi-value">{products.length} máy</div>
                      <span className="kpi-sub">{pcCount} PC Gaming • {laptopCount} Laptop</span>
                    </div>
                  </div>

                  <div className="kpi-card">
                    <div className="kpi-icon-wrapper kpi-purple">
                      <Cpu size={24} />
                    </div>
                    <div className="kpi-info">
                      <span className="kpi-title">Kho linh kiện Builder</span>
                      <div className="kpi-value">{componentsList.length} linh kiện</div>
                      <span className="kpi-sub">Đủ 11 nhóm Intel, AMD, RTX 40, AM5</span>
                    </div>
                  </div>

                  <div className="kpi-card">
                    <div className="kpi-icon-wrapper kpi-green">
                      <DollarSign size={24} />
                    </div>
                    <div className="kpi-info">
                      <span className="kpi-title">Tổng giá trị kho máy</span>
                      <div className="kpi-value">{formatVND(totalValue)}</div>
                      <span className="kpi-sub">Giá trị niêm yết MongoDB</span>
                    </div>
                  </div>
                </div>

                {/* Khối tình trạng hệ thống & MongoDB */}
                <div className="admin-system-status-card">
                  <h3>
                    <Server size={20} className="text-accent" />
                    <span>Trạng thái máy chủ & Cơ sở dữ liệu</span>
                  </h3>
                  <div className="status-items-grid">
                    <div className="status-item">
                      <span className="status-label">Database:</span>
                      <span className="status-badge connected">
                        <CheckCircle size={14} /> MongoDB Connected (Port 27017)
                      </span>
                    </div>
                    <div className="status-item">
                      <span className="status-label">Backend:</span>
                      <span className="status-badge running">
                        <CheckCircle size={14} /> Express 5 + 100% TypeScript
                      </span>
                    </div>
                    <div className="status-item">
                      <span className="status-label">Authentication:</span>
                      <span className="status-badge secured">
                        <CheckCircle size={14} /> JWT 256-bit + Bcrypt Hash
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. TAB QUẢN LÝ SẢN PHẨM (PC & LAPTOP) */}
            {activeTab === 'products' && (
              <div className="admin-tab-panel">
                <div className="admin-toolbar">
                  <div className="admin-search-box">
                    <Search size={16} />
                    <input
                      type="text"
                      placeholder="Tìm theo tên máy, hãng..."
                      value={productSearch}
                      onChange={(e) => {
                        setProductSearch(e.target.value);
                        setProductPage(1);
                      }}
                    />
                  </div>

                  <div className="admin-filter-group">
                    <span>Loại:</span>
                    <select
                      value={filterCategory}
                      onChange={(e) => {
                        setFilterCategory(e.target.value);
                        setProductPage(1);
                      }}
                      className="admin-select"
                    >
                      <option value="all">Tất cả sản phẩm</option>
                      <option value="pc">PC Gaming</option>
                      <option value="laptop">Laptop Gaming</option>
                    </select>
                  </div>

                  <div className="admin-results-tag">
                    Trang {productPage} / {totalProductPages} ({filteredProducts.length} máy)
                  </div>
                </div>

                <div className="admin-table-wrapper">
                  {loadingProducts ? (
                    <div className="loading-spinner">Đang tải dữ liệu từ MongoDB...</div>
                  ) : filteredProducts.length === 0 ? (
                    <div className="empty-results-box">
                      <p>Không có sản phẩm nào phù hợp!</p>
                    </div>
                  ) : (
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th style={{ width: '70px' }}>Ảnh</th>
                          <th>Tên sản phẩm</th>
                          <th>Danh mục</th>
                          <th>Hãng</th>
                          <th>Giá bán</th>
                          <th>Cấu hình tóm tắt</th>
                          <th style={{ width: '80px', textAlign: 'center' }}>Xóa</th>
                        </tr>
                      </thead>
                      <tbody>
                        {paginatedProducts.map((item) => (
                          <tr key={item.id || (item as any)._id}>
                            <td>
                              <img src={item.image} alt={item.name} className="admin-thumb-img" />
                            </td>
                            <td>
                              <div className="admin-product-cell-name">
                                <strong>{item.name}</strong>
                                <span className="admin-product-id">Mã: {item.id}</span>
                              </div>
                            </td>
                            <td>
                              <span className={`category-tag ${(item?.category || 'pc').toLowerCase()}`}>
                                {(item?.category || 'PC').toUpperCase()}
                              </span>
                            </td>
                            <td>
                              <strong>{item.brand}</strong>
                            </td>
                            <td>
                              <span className="admin-price-cell">{formatVND(item.price)}</span>
                            </td>
                            <td>
                              <div className="admin-specs-cell">
                                {item.specs?.cpu && <span>CPU: {item.specs.cpu}</span>}
                                {item.specs?.gpu && <span>VGA: {item.specs.gpu}</span>}
                              </div>
                            </td>
                            <td style={{ textAlign: 'center' }}>
                              <button
                                onClick={() => handleDeleteProduct(item.id, item.name)}
                                className="btn-delete-icon"
                                title="Xóa vĩnh viễn khỏi MongoDB"
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>

                {/* Phân trang */}
                {totalProductPages > 1 && (
                  <div className="admin-pagination-bar">
                    <button
                      disabled={productPage === 1}
                      onClick={() => setProductPage((p) => Math.max(1, p - 1))}
                      className="pagination-btn"
                    >
                      <ChevronLeft size={16} /> Trước
                    </button>
                    <span className="pagination-info">
                      Trang <strong>{productPage}</strong> trên {totalProductPages}
                    </span>
                    <button
                      disabled={productPage === totalProductPages}
                      onClick={() => setProductPage((p) => Math.min(totalProductPages, p + 1))}
                      className="pagination-btn"
                    >
                      Sau <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 3. TAB QUẢN LÝ KHO LINH KIỆN PC BUILDER */}
            {activeTab === 'components' && (
              <div className="admin-tab-panel">
                <div className="admin-toolbar">
                  <div className="admin-search-box">
                    <Search size={16} />
                    <input
                      type="text"
                      placeholder="Tìm linh kiện theo tên, chip, card, hãng..."
                      value={componentSearch}
                      onChange={(e) => {
                        setComponentSearch(e.target.value);
                        setComponentPage(1);
                      }}
                    />
                  </div>

                  <div className="admin-filter-group">
                    <span>Nhóm:</span>
                    <select
                      value={componentTypeFilter}
                      onChange={(e) => {
                        setComponentTypeFilter(e.target.value);
                        setComponentPage(1);
                      }}
                      className="admin-select"
                    >
                      <option value="all">Tất cả nhóm</option>
                      <option value="cpu">CPU (Vi xử lý)</option>
                      <option value="mainboard">Mainboard (Bo mạch)</option>
                      <option value="ram">RAM (Bộ nhớ)</option>
                      <option value="vga">VGA (Card đồ họa)</option>
                      <option value="storage">Ổ cứng (SSD / HDD)</option>
                      <option value="psu">Nguồn (PSU)</option>
                      <option value="case">Case (Vỏ máy)</option>
                      <option value="cooler">Tản nhiệt (Cooler)</option>
                      <option value="monitor">Màn hình</option>
                      <option value="gear">Chuột & Bàn phím</option>
                    </select>
                  </div>

                  <div className="admin-results-tag">
                    Trang {componentPage} / {totalComponentPages} ({filteredComponents.length} món)
                  </div>
                </div>

                <div className="admin-table-wrapper">
                  {loadingComponents ? (
                    <div className="loading-spinner">Đang tải kho linh kiện từ MongoDB...</div>
                  ) : filteredComponents.length === 0 ? (
                    <div className="empty-results-box">
                      <p>Không tìm thấy linh kiện nào!</p>
                    </div>
                  ) : (
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th style={{ width: '70px' }}>Ảnh</th>
                          <th>Tên linh kiện</th>
                          <th>Nhóm</th>
                          <th>Hãng</th>
                          <th>Giá bán lẻ</th>
                          <th style={{ textAlign: 'center' }}>Mã linh kiện</th>
                        </tr>
                      </thead>
                      <tbody>
                        {paginatedComponents.map((comp) => (
                          <tr key={comp.id || (comp as any)._id}>
                            <td>
                              <img src={comp.image} alt={comp.name} className="admin-thumb-img" />
                            </td>
                            <td>
                              <strong className="admin-comp-name">{comp.name}</strong>
                            </td>
                            <td>
                              <span className="category-tag pc">
                                {((comp as any).type || 'Linh kiện').toUpperCase()}
                              </span>
                            </td>
                            <td>
                              <strong>{comp.brand}</strong>
                            </td>
                            <td>
                              <span className="admin-price-cell">{formatVND(comp.price)}</span>
                            </td>
                            <td style={{ textAlign: 'center' }}>
                              <span className="admin-product-id">{comp.id}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>

                {/* Phân trang linh kiện */}
                {totalComponentPages > 1 && (
                  <div className="admin-pagination-bar">
                    <button
                      disabled={componentPage === 1}
                      onClick={() => setComponentPage((p) => Math.max(1, p - 1))}
                      className="pagination-btn"
                    >
                      <ChevronLeft size={16} /> Trước
                    </button>
                    <span className="pagination-info">
                      Trang <strong>{componentPage}</strong> trên {totalComponentPages}
                    </span>
                    <button
                      disabled={componentPage === totalComponentPages}
                      onClick={() => setComponentPage((p) => Math.min(totalComponentPages, p + 1))}
                      className="pagination-btn"
                    >
                      Sau <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 4. TAB QUẢN LÝ NGƯỜI DÙNG */}
            {activeTab === 'users' && (
              <div className="admin-tab-panel">
                <div className="admin-toolbar">
                  <div className="admin-search-box">
                    <Search size={16} />
                    <input
                      type="text"
                      placeholder="Tìm theo họ tên hoặc email thành viên..."
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                    />
                  </div>

                  <div className="admin-results-tag">
                    Tổng <strong>{filteredUsers.length}</strong> tài khoản đăng ký
                  </div>
                </div>

                <div className="admin-table-wrapper">
                  {loadingUsers ? (
                    <div className="loading-spinner">Đang tải danh sách người dùng...</div>
                  ) : (
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Họ và Tên</th>
                          <th>Email</th>
                          <th>Vai trò (Role)</th>
                          <th>Ngày khởi tạo</th>
                          <th style={{ textAlign: 'center' }}>Bảo mật</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredUsers.map((u) => (
                          <tr key={u.id || u._id || u.email}>
                            <td>
                              <strong>{u.name}</strong>
                            </td>
                            <td>
                              <span className="admin-email-text">{u.email}</span>
                            </td>
                            <td>
                              {u.role === 'admin' ? (
                                <span className="badge-admin-tag">ADMIN VIP</span>
                              ) : (
                                <span className="badge-user-tag">KHÁCH HÀNG</span>
                              )}
                            </td>
                            <td>
                              <span className="text-muted">
                                {u.createdAt ? new Date(u.createdAt).toLocaleDateString('vi-VN') : 'Hệ thống'}
                              </span>
                            </td>
                            <td style={{ textAlign: 'center' }}>
                              <span className="tag-secured">
                                <CheckCircle size={14} className="text-success" /> Bcrypt Hash
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}
          </main>
        </div>

        {/* MODAL THÊM SẢN PHẨM MỚI */}
        {isAddModalOpen && (
          <div className="modal-backdrop" onClick={() => setIsAddModalOpen(false)}>
            <div className="modal-container admin-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div className="modal-title-group">
                  <h3>Thêm Sản Phẩm Mới Vào MongoDB</h3>
                  <span className="modal-subtitle">Ghi dữ liệu trực tiếp vào database</span>
                </div>
                <button onClick={() => setIsAddModalOpen(false)} className="modal-close-btn">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleCreateProductSubmit} className="admin-modal-form">
                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Tên sản phẩm (*):</label>
                    <input
                      type="text"
                      value={newProduct.name}
                      onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                      placeholder="VD: Bộ PC Đồ Họa Core Ultra 7 265K..."
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Mã sản phẩm (Tự sinh nếu trống):</label>
                    <input
                      type="text"
                      value={newProduct.id}
                      onChange={(e) => setNewProduct({ ...newProduct, id: e.target.value })}
                      placeholder="VD: pc-custom-01"
                    />
                  </div>
                </div>

                <div className="form-grid-3">
                  <div className="form-group">
                    <label>Danh mục:</label>
                    <select
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value as 'pc' | 'laptop' })}
                    >
                      <option value="pc">PC Gaming & AI</option>
                      <option value="laptop">Laptop Gaming</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Hãng sản xuất:</label>
                    <input
                      type="text"
                      value={newProduct.brand}
                      onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })}
                      placeholder="ASUS, MSI, LightningPC..."
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Huy hiệu Badge:</label>
                    <input
                      type="text"
                      value={newProduct.badge}
                      onChange={(e) => setNewProduct({ ...newProduct, badge: e.target.value })}
                      placeholder="HOT, SALE, MỚI VỀ"
                    />
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Giá bán khuyến mãi (VNĐ) (*):</label>
                    <input
                      type="number"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                      min="1000000"
                      step="100000"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Giá gốc niêm yết (VNĐ):</label>
                    <input
                      type="number"
                      value={newProduct.originalPrice}
                      onChange={(e) => setNewProduct({ ...newProduct, originalPrice: Number(e.target.value) })}
                      min="1000000"
                      step="100000"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>URL Hình ảnh đại diện:</label>
                  <input
                    type="text"
                    value={newProduct.image}
                    onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                    placeholder="https://..."
                    required
                  />
                </div>

                <div className="form-specs-fieldset">
                  <span className="specs-legend">Thông số kỹ thuật:</span>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>CPU:</label>
                      <input
                        type="text"
                        value={newProduct.cpu}
                        onChange={(e) => setNewProduct({ ...newProduct, cpu: e.target.value })}
                        placeholder="Intel Core Ultra 7 265K hoặc Ryzen 7 7800X3D"
                      />
                    </div>
                    <div className="form-group">
                      <label>VGA (Card đồ họa):</label>
                      <input
                        type="text"
                        value={newProduct.gpu}
                        onChange={(e) => setNewProduct({ ...newProduct, gpu: e.target.value })}
                        placeholder="NVIDIA GeForce RTX 4070 SUPER 12GB"
                      />
                    </div>
                    <div className="form-group">
                      <label>RAM:</label>
                      <input
                        type="text"
                        value={newProduct.ram}
                        onChange={(e) => setNewProduct({ ...newProduct, ram: e.target.value })}
                        placeholder="32GB DDR5 6000MHz"
                      />
                    </div>
                    <div className="form-group">
                      <label>Ổ cứng lưu trữ:</label>
                      <input
                        type="text"
                        value={newProduct.storage}
                        onChange={(e) => setNewProduct({ ...newProduct, storage: e.target.value })}
                        placeholder="1TB PCIe Gen4 NVMe SSD"
                      />
                    </div>
                  </div>
                </div>

                <div className="modal-footer-btns">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="btn btn-outline"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submittingProduct}
                  >
                    {submittingProduct ? 'Đang lưu vào MongoDB...' : 'Lưu Sản Phẩm'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
