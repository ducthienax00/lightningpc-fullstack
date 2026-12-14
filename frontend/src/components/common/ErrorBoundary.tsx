import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught React Error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  private handleReload = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="error-boundary-wrap" role="alert">
          <div className="error-boundary-card">
            <div className="error-boundary-icon">
              <AlertTriangle size={32} />
            </div>

            <h2 className="error-boundary-title">Đã Xảy Ra Sự Cố Hiển Thị</h2>
            <p className="error-boundary-desc">
              Hệ thống đã tự động bảo vệ ứng dụng để không làm mất dữ liệu của bạn.
              {this.state.error?.message && (
                <code className="error-boundary-code">{this.state.error.message}</code>
              )}
            </p>

            <div className="error-boundary-actions">
              <button type="button" onClick={this.handleReload} className="btn btn-outline">
                <RotateCcw size={16} />
                <span>Tải lại trang</span>
              </button>

              <button type="button" onClick={this.handleReset} className="btn btn-primary">
                <Home size={16} />
                <span>Về Trang Chủ</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return <>{this.props.children}</>;
  }
}

export default ErrorBoundary;
