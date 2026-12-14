import React from 'react';
import { Flame, Clock, Zap } from 'lucide-react';
import useCountdown from '../../hooks/useCountdown';

interface FlashSaleBannerProps {
  initialSeconds?: number;
  title?: string;
}

const FlashSaleBanner: React.FC<FlashSaleBannerProps> = ({
  initialSeconds = 18000,
  title = 'GIÁ TỐT MỖI NGÀY - FLASH SALE GIỜ VÀNG'
}) => {
  // === 1. STATE QUẢN LÝ DỮ LIỆU ===
  const { formatted } = useCountdown(initialSeconds);

  // === 4. RENDER GIAO DIỆN (TSX) ===
  return (
    <div className="flash-sale-banner">
      <div className="flash-sale-left">
        <div className="flash-badge">
          <Flame size={20} className="flame-icon" />
          <Zap size={16} className="zap-icon" />
        </div>
        <div>
          <h3 className="flash-title">{title}</h3>
          <p className="flash-subtitle">Giảm giá kịch sàn cho các dàn PC Gaming và Laptop cấu hình khủng</p>
        </div>
      </div>

      <div className="flash-sale-timer">
        <div className="timer-label">
          <Clock size={16} />
          <span>Kết thúc sau:</span>
        </div>
        <div className="countdown-box">
          <span className="time-block">{formatted.h}</span>
          <span className="time-colon">:</span>
          <span className="time-block">{formatted.m}</span>
          <span className="time-colon">:</span>
          <span className="time-block">{formatted.s}</span>
        </div>
      </div>
    </div>
  );
};

export default FlashSaleBanner;
