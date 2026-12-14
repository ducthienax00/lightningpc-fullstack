import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Mail, Lock, AlertCircle, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const LoginPage: React.FC = () => {
  // === 1. STATE QUẢN LÝ DỮ LIỆU ===
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const { login } = useAuth();
  const navigate = useNavigate();

  // === 2. GỌI API (EFFECTS) ===
  // Không có effect riêng

  // === 3. HÀM XỬ LÝ LOGIC (HANDLERS) ===
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim() || !password) {
      setErrorMessage('Vui lòng nhập đầy đủ Email và Mật khẩu!');
      return;
    }

    try {
      setSubmitting(true);
      const res = await login(email.trim(), password);

      if (res.success) {
        if (res.user?.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        setErrorMessage(res.message || 'Email hoặc mật khẩu không đúng!');
      }
    } catch (err: any) {
      setErrorMessage('Không thể kết nối đến máy chủ. Vui lòng kiểm tra lại!');
    } finally {
      setSubmitting(false);
    }
  };

  // Đăng nhập nhanh 1-click cho tài khoản mẫu test
  const handleQuickLogin = async (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setErrorMessage('');

    try {
      setSubmitting(true);
      const res = await login(demoEmail, demoPass);

      if (res.success) {
        if (res.user?.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        setErrorMessage(res.message || 'Email hoặc mật khẩu không chính xác!');
      }
    } catch (err: any) {
      setErrorMessage('Không thể kết nối đến máy chủ. Vui lòng kiểm tra lại!');
    } finally {
      setSubmitting(false);
    }
  };

  // === 4. RENDER GIAO DIỆN (TSX) ===
  return (
    <div className="auth-page">
      <div className="container auth-container">
        <div className="auth-card">
          {/* Header Card */}
          <div className="auth-header">
            <div className="auth-icon-badge">
              <LogIn size={26} className="text-accent" />
            </div>
            <h2 className="auth-title">Đăng Nhập Tài Khoản</h2>
            <p className="auth-subtitle">Chào mừng bạn quay trở lại với Lightning PC Platform</p>
          </div>

          {/* Quick Demo Credentials Box - 1-Click Instant Login */}
          <div className="demo-accounts-box">
            <div className="demo-title">
              <Sparkles size={14} className="text-accent" />
              <span>Tài khoản mẫu test nhanh (Bấm 1 Click vào luôn):</span>
            </div>
            <div className="demo-btn-group">
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleQuickLogin('admin@lightningpc.vn', 'admin123456')}
                className="btn-demo demo-admin"
                title="Đăng nhập ngay với quyền Admin VIP"
              >
                <span className="demo-btn-icon">⚡</span>
                <div className="demo-btn-content">
                  <strong>Vào Ngay Admin VIP (Toàn quyền quản trị)</strong>
                  <span>admin@lightningpc.vn (1-click vào thẳng Dashboard)</span>
                </div>
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={() => handleQuickLogin('user@gmail.com', 'user123456')}
                className="btn-demo demo-user"
                title="Đăng nhập ngay với tài khoản Khách Hàng"
              >
                <span className="demo-btn-icon">👤</span>
                <div className="demo-btn-content">
                  <strong>Vào Ngay Khách Hàng (Tài khoản mẫu)</strong>
                  <span>user@gmail.com (1-click test đặt hàng, build PC)</span>
                </div>
              </button>
            </div>
          </div>

          {/* Error Alert */}
          {errorMessage && (
            <div className="auth-error-alert">
              <AlertCircle size={18} />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Form */}
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Địa chỉ Email:</label>
              <div className="input-with-icon">
                <Mail size={18} className="field-icon" />
                <input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <div className="label-row">
                <label htmlFor="password">Mật khẩu:</label>
                <a href="#forgot" className="forgot-link">Quên mật khẩu?</a>
              </div>
              <div className="input-with-icon">
                <Lock size={18} className="field-icon" />
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg auth-submit-btn"
              disabled={submitting}
            >
              <span>{submitting ? 'Đang xác thực...' : 'Đăng Nhập Ngay'}</span>
              <ArrowRight size={18} />
            </button>
          </form>

          {/* Footer Card */}
          <div className="auth-footer">
            <span>Bạn chưa có tài khoản? </span>
            <Link to="/register" className="auth-switch-link">
              Đăng ký thành viên mới
            </Link>
          </div>

          <div className="auth-guarantee">
            <ShieldCheck size={14} className="text-accent" />
            <span>Bảo mật chuẩn JWT 256-bit & Mã hóa bcrypt an toàn</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
