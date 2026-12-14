// === HÀM TIỆN ÍCH ĐỊNH DẠNG (FORMATTERS) ===

/**
 * Định dạng số thành tiền tệ VNĐ (VD: 15000000 -> 15.000.000 ₫)
 * @param {number} amount - Số tiền cần định dạng
 * @returns {string} Chuỗi tiền tệ đã được định dạng
 */
export const formatVND = (amount?: number | null): string => {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return '0 ₫';
  }
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount);
};

/**
 * Đổi số giây sang đối tượng Giờ : Phút : Giây (HH:MM:SS)
 * @param {number} totalSeconds - Tổng số giây còn lại
 * @returns {{ h: string, m: string, s: string }}
 */
export const formatTimeCountdown = (totalSeconds: number): { h: string; m: string; s: string } => {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds || 0));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;

  return {
    h: String(hours).padStart(2, '0'),
    m: String(minutes).padStart(2, '0'),
    s: String(seconds).padStart(2, '0')
  };
};
