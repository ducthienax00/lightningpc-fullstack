import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, User, Mail, Lock, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const RegisterPage: React.FC = () => {
  // === 1. STATE QUẢN LÝ DỮ LIỆU ===
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [role, setRole] = useState<'user' | 'admin'>('user');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const { register } = useAuth();
  const navigate = useNavigate();

  // === 2. GỌI API (EFFECTS) ===
  // Không có

  // === 3. HÀM XỬ LÝ LOGIC (HANDLERS) ===
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim() || !email.trim() || !password) {
      setErrorMessage('Vui lòng điền đầy đủ tất cả các trường!');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Mật khẩu phải có độ dài từ 6 ký tự trở lên!');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Mật khẩu xác nhận không khớp nhau!');
      return;
    }

    try {
      setSubmitting(true);
      const res = await register(name.trim(), email.trim(), password, role);

      if (res.success) {
        alert('🎉 Đăng ký tài khoản thành công!');
        if (role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        setErrorMessage(res.message || 'Đăng ký không thành công!');
      }
    } catch (err: any) {
      setErrorMessage('Lỗi hệ thống khi đăng ký. Vui lòng thử lại!');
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
              <UserPlus size={26} className="text-accent" />
            </div>
            <h2 className="auth-title">Đăng Ký Thành Viên</h2>
            <p className="auth-subtitle">Trở thành thành viên của cộng đồng đam mê Lightning PC</p>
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
              <label htmlFor="name">Họ và Tên:</label>
              <div className="input-with-icon">
                <User size={18} className="field-icon" />
                <input
                  id="name"
                  type="text"
                  placeholder="Ví dụ: Hoàng Đức Thiện"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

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
              <label htmlFor="password">Mật khẩu:</label>
              <div className="input-with-icon">
                <Lock size={18} className="field-icon" />
                <input
                  id="password"
                  type="password"
                  placeholder="Ít nhất 6 ký tự"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Xác nhận mật khẩu:</label>
              <div className="input-with-icon">
                <Lock size={18} className="field-icon" />
                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="Nhập lại mật khẩu"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="role">Loại tài khoản muốn tạo:</label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value as 'user' | 'admin')}
                className="auth-select"
              >
                <option value="user">Khách hàng thông thường (User)</option>
                <option value="admin">Quản trị viên hệ thống (Admin)</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg auth-submit-btn"
              disabled={submitting}
            >
              <span>{submitting ? 'Đang tạo tài khoản...' : 'Đăng Ký Tài Khoản'}</span>
              <ArrowRight size={18} />
            </button>
          </form>

          {/* Footer Card */}
          <div className="auth-footer">
            <span>Bạn đã có tài khoản rồi? </span>
            <Link to="/login" className="auth-switch-link">
              Đăng nhập ngay
            </Link>
          </div>

          <div className="auth-guarantee">
            <ShieldCheck size={14} className="text-accent" />
            <span>Cam kết bảo mật thông tin tài khoản 100%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
