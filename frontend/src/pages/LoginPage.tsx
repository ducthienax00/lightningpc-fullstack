import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Mail, Lock, AlertCircle, ArrowRight, ShieldCheck, Sparkles, User, Info } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [showForgotTip, setShowForgotTip] = useState<boolean>(false);

  const { login } = useAuth();
  const navigate = useNavigate();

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
    } catch {
      setErrorMessage('Không thể kết nối đến máy chủ. Vui lòng kiểm tra lại!');
    } finally {
      setSubmitting(false);
    }
  };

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
    } catch {
      setErrorMessage('Không thể kết nối đến máy chủ. Vui lòng kiểm tra lại!');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="container auth-container">
        <div className="auth-card">
          {/* Header Card */}
          <div className="auth-header">
            <div className="auth-icon-badge" aria-hidden="true">
              <LogIn size={24} className="text-accent" />
            </div>
            <h1 className="auth-title">Đăng Nhập Tài Khoản</h1>
            <p className="auth-subtitle">Chào mừng bạn quay trở lại với Lightning PC Platform</p>
          </div>

          {/* Quick Demo Credentials Box */}
          <div className="demo-accounts-box">
            <div className="demo-title">
              <Sparkles size={14} className="text-accent" />
              <span>Đăng nhập nhanh 1-Click bằng tài khoản mẫu:</span>
            </div>
            <div className="demo-btn-group">
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleQuickLogin('admin@lightningpc.vn', 'admin123456')}
                className="btn-demo demo-admin"
                title="Đăng nhập ngay với quyền Admin"
              >
                <span className="demo-btn-icon admin" aria-hidden="true">
                  <ShieldCheck size={18} />
                </span>
                <div className="demo-btn-content">
                  <strong>Tài khoản Quản Trị Viên (Admin)</strong>
                  <span>admin@lightningpc.vn — Vào thẳng Dashboard</span>
                </div>
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={() => handleQuickLogin('user@gmail.com', 'user123456')}
                className="btn-demo demo-user"
                title="Đăng nhập ngay với tài khoản Khách hàng"
              >
                <span className="demo-btn-icon user" aria-hidden="true">
                  <User size={18} />
                </span>
                <div className="demo-btn-content">
                  <strong>Tài khoản Khách Hàng (User)</strong>
                  <span>user@gmail.com — Mua sắm &amp; Build cấu hình PC</span>
                </div>
              </button>
            </div>
          </div>

          {errorMessage && (
            <div className="auth-error-alert" role="alert">
              <AlertCircle size={18} />
              <span>{errorMessage}</span>
            </div>
          )}

          {showForgotTip && (
            <div className="auth-info-alert" role="status">
              <Info size={18} />
              <span>
                Liên hệ Hotline <strong>1900 8888</strong> để cấp lại mật khẩu, hoặc sử dụng nút đăng nhập nhanh phía trên.
              </span>
            </div>
          )}

          {/* Form */}
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Địa chỉ Email
              </label>
              <div className="input-with-icon">
                <Mail size={17} className="field-icon" />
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
                <label htmlFor="password" className="form-label">
                  Mật khẩu
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotTip((prev) => !prev)}
                  className="forgot-link"
                >
                  Quên mật khẩu?
                </button>
              </div>
              <div className="input-with-icon">
                <Lock size={17} className="field-icon" />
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
            <ShieldCheck size={15} className="text-accent" />
            <span>Bảo mật chuẩn JWT 256-bit &amp; Mã hóa bcrypt an toàn</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
