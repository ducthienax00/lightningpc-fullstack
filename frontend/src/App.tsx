import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { BuilderProvider } from './context/BuilderContext';
import { MobileMenuProvider } from './context/MobileMenuContext';

// Common Components
import Header from './components/common/Header';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import CartModal from './components/cart/CartModal';
import ProtectedRoute from './components/common/ProtectedRoute';
import SkyscraperBanners from './components/common/SkyscraperBanners';
import MobileDrawer from './components/common/MobileDrawer';
import MobileBottomNav from './components/common/MobileBottomNav';
import ErrorBoundary from './components/common/ErrorBoundary';

// Pages
import HomePage from './pages/HomePage';
import PCPage from './pages/PCPage';
import LaptopPage from './pages/LaptopPage';
import BuilderPage from './pages/BuilderPage';
import ComponentsPage from './pages/ComponentsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminPage from './pages/AdminPage';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <BuilderProvider>
            <MobileMenuProvider>
              <BrowserRouter>
                <div className="app-root">
                  {/* Menu Drawer trượt từ trái sang trên mobile/tablet */}
                  <MobileDrawer />

                  {/* Drawer giỏ hàng trượt nhanh từ phải sang */}
                  <CartModal />

                  {/* 2 Banner quảng cáo dọc 2 bên sườn (NguyenCongPC Skyscraper Ads) */}
                  <SkyscraperBanners />

                  {/* 1. Header trên cùng (Logo, Search, Auth, Dark/Light Mode, Cart) */}
                  <Header />

                  {/* 2. Thanh menu điều hướng & Mega Menu đa tầng */}
                  <Navbar />

                {/* 3. Nội dung trang thay đổi linh hoạt theo URL Router */}
                <main className="main-content">
                  <ErrorBoundary>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/pc" element={<PCPage />} />
                      <Route path="/laptop" element={<LaptopPage />} />
                      <Route path="/components" element={<ComponentsPage />} />
                      <Route path="/monitor" element={<ComponentsPage />} />
                      <Route path="/vga" element={<ComponentsPage />} />
                      <Route path="/builder" element={<BuilderPage />} />
                      <Route path="/product/:id" element={<ProductDetailPage />} />
                      <Route path="/cart" element={<CartPage />} />
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/register" element={<RegisterPage />} />

                      {/* Tuyến đường Quản trị Hệ thống được bảo vệ quyền Admin */}
                      <Route
                        path="/admin"
                        element={
                          <ProtectedRoute adminOnly={true}>
                            <AdminPage />
                          </ProtectedRoute>
                        }
                      />
                    </Routes>
                  </ErrorBoundary>
                </main>

                {/* 4. Chân trang Footer thông tin chính sách */}
                <Footer />

                {/* 5. Thanh điều hướng đáy màn hình Bottom Nav cho Mobile */}
                <MobileBottomNav />
              </div>
            </BrowserRouter>
          </MobileMenuProvider>
        </BuilderProvider>
      </CartProvider>
    </AuthProvider>
  </ThemeProvider>
);
}

export default App;
