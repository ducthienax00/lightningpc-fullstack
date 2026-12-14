// Lấy JWT_SECRET từ biến môi trường. Không hard-code secret trong mã nguồn.
export const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET chưa được cấu hình trong biến môi trường!');
  }
  return secret;
};
