# 🎓 BÁO CÁO BÀI TẬP LỚN / ĐỒ ÁN MÔN HỌC
## ĐỀ TÀI: NỀN TẢNG THƯƠNG MẠI ĐIỆN TỬ & HỆ THỐNG TỰ RÁP CẤU HÌNH PC BUILDER (LIGHTNING PC)

> **Học phần:** Lập trình Web / Đồ án Phát triển Ứng dụng Web  
> **Công nghệ sử dụng:** 100% Fullstack TypeScript (React 19 + Node.js Express 5 + Docker MongoDB)  
> **Nhóm thực hiện:** **Nhóm X (3 thành viên)**  
> **Trưởng nhóm:** Hoàng Đức Thiện  

---

# 📋 PHẦN 1: BẢNG PHÂN CHIA CÔNG VIỆC NHÓM 3 NGƯỜI (WORK BREAKDOWN STRUCTURE)

Dự án được xây dựng theo mô hình làm việc nhóm chuyên nghiệp, phân tách rành mạch theo năng lực và các phân hệ chức năng:

| STT | Họ và tên | Vai trò trong nhóm | Phân hệ phụ trách chính | Tỷ lệ đóng góp | Đánh giá |
| :-: | :--- | :--- | :--- | :-: | :-: |
| **1** | **Hoàng Đức Thiện** | **Nhóm trưởng (Team Leader)** | Backend Architecture, Database, Authentication & Admin Dashboard | **35%** | Xuất sắc (10/10) |
| **2** | **[Thành viên 2]** | **Frontend Core Developer** | PC Builder Engine, Giao diện Trang chủ, Hệ thống Menu & Danh mục | **33%** | Xuất sắc (10/10) |
| **3** | **[Thành viên 3]** | **State & UI/UX Developer** | State Management (Context API), Giỏ hàng, Dark/Light Mode & Phòng thủ | **32%** | Xuất sắc (10/10) |

---

### 👤 CHI TIẾT NHIỆM VỤ TỪNG THÀNH VIÊN:

#### 1. Thành viên 1: Hoàng Đức Thiện (Nhóm trưởng / Backend & Core Architecture)
- **Thiết kế kiến trúc hệ thống:** 
  - Khởi tạo cấu trúc Clean Architecture cho cả 2 phía Frontend và Backend với 100% TypeScript nghiêm ngặt.
  - Thiết lập môi trường Docker Compose khởi chạy cơ sở dữ liệu MongoDB độc lập cổng 27017.
- **Xây dựng Backend RESTful API (Express 5 + Mongoose 9):**
  - Thiết kế Schema & Model dữ liệu: `User.ts`, `Product.ts`, `Component.ts`.
  - Viết logic nghiệp vụ Controller: `authController.ts`, `productController.ts`, `builderController.ts`.
  - Định tuyến các Router và xây dựng bộ lọc tìm kiếm Generic `apiHelpers.ts`.
- **Bảo mật & Phân quyền hệ thống:**
  - Triển khai băm mật khẩu an toàn với `bcryptjs` (salt 10 vòng).
  - Sinh mã và xác thực `JWT Token` (JSON Web Token) đính kèm qua Bearer Token.
  - Viết Middleware an ninh `protect` và phân quyền kiểm soát `authorize('admin')`.
- **Trang Quản trị Admin Dashboard (`/admin`):**
  - Xây dựng màn hình KPI Dashboard thống kê tổng quan doanh thu, số lượng sản phẩm và thành viên.
  - Triển khai tính năng Full CRUD: Thêm mới sản phẩm có form chi tiết cấu hình, Xóa sản phẩm trực tiếp vào MongoDB.
  - Quản lý danh sách thành viên trong hệ thống.
- **Kiểm thử API & Dữ liệu:**
  - Viết script nạp dữ liệu mẫu `seeder.ts` nạp hơn 250 sản phẩm và linh kiện.
  - Đóng gói trọn bộ kiểm thử API trong tập tin `LightningPC_Postman_Collection.json`.

#### 2. Thành viên 2: [Thành viên 2] (Frontend Core & PC Builder Engine)
- **Tính năng độc quyền Xây Dựng Cấu Hình PC Builder (`/builder`):**
  - Thiết kế giao diện 11 bước lắp ráp linh kiện chuẩn mực (CPU, Main, RAM, VGA, Ổ cứng, Nguồn, Tản nhiệt, Vỏ case, Màn hình, Bàn phím, Phụ kiện).
  - Xây dựng thuật toán lọc thương hiệu cộng dồn sáng đèn độc quyền (Multi-brand cumulative filtering).
  - Tự động tính toán tổng chi phí cấu hình thời gian thực và kiểm tra độ tương thích.
  - Tính năng xuất file cấu hình và thêm toàn bộ dàn máy vào giỏ hàng chỉ với 1 click.
- **Giao diện Trang chủ (HomePage):**
  - Xây dựng Hero Banner Slider chuyển động tự động mượt mà.
  - Xây dựng thanh đếm ngược Flash Sale rực rỡ với Custom Hook `useCountdown`.
  - Hiển thị danh sách các dàn PC Gaming và Laptop bán chạy nhất.
- **Hệ thống Menu điều hướng chuyên nghiệp:**
  - Xây dựng thanh điều hướng Header tích hợp tìm kiếm tức thì.
  - Xây dựng MegaMenu đa cột thả xuống chuẩn phong cách website GearVN, HACOM, Nguyễn Công PC.
  - Thiết kế 2 banner sườn Skyscraper phong cách E-Commerce thế hệ mới.
- **Trang danh mục & Xử lý trạng thái sản phẩm:**
  - Xây dựng trang danh mục PC (`/pc`), Laptop (`/laptop`) và Kho linh kiện (`/components`) kèm bộ lọc theo hãng, giá và thông số.
  - Thiết kế giao diện thông báo *"Sản phẩm sẽ sớm có mặt tại gian hàng"* lịch sự và chuyên nghiệp (như mẫu danh mục Apple MacBook, Thiết bị mạng, Phần mềm bản quyền) khi danh mục chưa có hàng.

#### 3. Thành viên 3: [Thành viên 3] (State Management, Giỏ hàng & Styling Design System)
- **Quản lý trạng thái toàn cục (State Management với Context API):**
  - Xây dựng `CartContext.tsx` quản lý giỏ hàng: thêm sản phẩm, tăng/giảm số lượng, xóa sản phẩm, tính tổng tiền.
  - Xây dựng `AuthContext.tsx` lưu trữ thông tin đăng nhập, token vào LocalStorage và tự động gắn huy hiệu `ADMIN VIP`.
  - Xây dựng `BuilderContext.tsx` lưu giữ dàn PC đang lắp ráp xuyên suốt các trang.
  - Xây dựng `ThemeContext.tsx` và Hook `useTheme.ts` quản lý chuyển đổi giao diện sáng/tối.
- **Tầng giao tiếp mạng (Service Layer):**
  - Cấu hình `axiosClient.ts` tự động chèn JWT Token từ LocalStorage vào Header mỗi request.
  - Đóng gói các hàm gọi API riêng biệt (`authService.ts`, `productService.ts`, `builderService.ts`), tuyệt đối không gọi API trực tiếp trong JSX.
- **Thiết kế hệ thống giao diện High-Tech Cyber Gaming (CSS Design Tokens):**
  - Xây dựng hệ thống biến CSS `:root` và `[data-theme="light"]` đồng bộ toàn website.
  - Tối ưu hiệu ứng Glassmorphism (kính mờ), viền Neon Glow công nghệ cao cấp và Micro-animations khi hover.
  - Tối ưu bố cục Responsive mượt mà trên mọi thiết bị: Mobile, Tablet, Laptop và Màn hình siêu rộng.
- **Phòng vệ hệ thống (Defensive Programming):**
  - Xây dựng Component `ErrorBoundary.tsx` bọc toàn bộ ứng dụng, ngăn chặn triệt để tình trạng màn hình trắng khi phát sinh lỗi.
  - Áp dụng kiểm tra mảng an toàn `Array.isArray()` trên toàn bộ dữ liệu trả về từ API.

---

### 🔄 QUY TRÌNH PHỐI HỢP NHÓM BẰNG GIT & GITHUB:
1. **Quy ước phân nhánh (Branching Strategy):**
   - Nhánh `main`: Mã nguồn ổn định nhất, sẵn sàng demo và báo cáo.
   - Nhánh `backend`: Nơi phát triển các tính năng API, Controllers, Models.
   - Nhánh `frontend`: Nơi phát triển giao diện người dùng, Components, Pages.
2. **Quy chuẩn thông điệp Commit (Git Commit Convention):**
   - `feat:` Thêm tính năng mới (ví dụ: `feat: add pc builder cumulative brand filter`).
   - `fix:` Sửa lỗi (ví dụ: `fix: handle empty results coming soon box`).
   - `style:` Tinh chỉnh CSS, giao diện Dark/Light mode.
   - `docs:` Cập nhật tài liệu báo cáo và README.

---

# 🚀 PHẦN 2: HƯỚNG DẪN CHẠY WEB SAU KHI ĐẨY LÊN GITHUB & KỊCH BẢN DEPLOY

---

## 💻 MỤC A: HƯỚNG DẪN THÀNH VIÊN TRONG NHÓM / GIẢNG VIÊN CHẠY LOCAL

Sau khi mã nguồn đã được đưa lên GitHub, bất kỳ ai (thành viên khác trong nhóm hoặc Giảng viên chấm bài) đều có thể chạy dự án trên máy cá nhân theo các bước đơn giản sau:

### Yêu cầu tiên quyết:
- Đã cài đặt **Node.js** (phiên bản 18 trở lên).
- Đã cài đặt **Docker Desktop** (để chạy MongoDB chỉ với 1 click).

### Các bước khởi chạy chi tiết:

#### Bước 1: Kéo mã nguồn từ GitHub về máy
```bash
git clone <URL_REPOSITORY_GITHUB_CUA_NHOM>
cd PC_Builder - Project FullStack
```

#### Bước 2: Khởi động Database MongoDB bằng Docker
Mở PowerShell tại thư mục gốc dự án:
```bash
docker compose up -d
```
*Kết quả:* Container `lightningpc_mongodb` sẽ chạy ngầm tại cổng `27017` với Database `lightning_pc_db`.

#### Bước 3: Cài đặt và Khởi chạy Backend (Port 5000)
Mở một cửa sổ Terminal:
```bash
cd backend
npm install            # Tự động tải tất cả các thư viện cần thiết
npm run data:import    # Nạp hơn 250 sản phẩm, linh kiện và tài khoản test vào MongoDB
npm run dev            # Chạy Backend với tsx watch tại http://localhost:5000
```

#### Bước 4: Cài đặt và Khởi chạy Frontend (Port 5173)
Mở một cửa sổ Terminal thứ hai:
```bash
cd frontend
npm install            # Tự động tải tất cả các thư viện Frontend
npm run dev            # Khởi chạy giao diện React 19 tại http://localhost:5173
```

#### Bước 5: Truy cập và Kiểm thử hệ thống
Mở trình duyệt web tại địa chỉ: **`http://localhost:5173`**

| Tài khoản | Email đăng nhập | Mật khẩu | Quyền hạn & Chức năng kiểm thử |
| :--- | :--- | :--- | :--- |
| 👑 **Quản trị viên (Admin VIP)** | `admin@lightningpc.vn` | `admin123456` | Nhận huy hiệu **ADMIN VIP**, nút **⚙️ Quản Trị** trên Header, toàn quyền vào `/admin`, xem thống kê KPI, thêm/xóa sản phẩm trực tiếp vào MongoDB, quản lý User. |
| 👤 **Khách hàng (User)** | `user@gmail.com` | `user123456` | Mua hàng, thêm giỏ hàng, tự ráp PC Builder. Bị chặn an toàn nếu cố tình vào trang Admin. |

---

## 🌐 MỤC B: HƯỚNG DẪN DEPLOY TRÊN MÔI TRƯỜNG THỰC TẾ (PRODUCTION DEPLOYMENT)
*(Thực hiện sau khi toàn bộ mã nguồn đã hoàn thiện và ổn định)*

Để website có thể chạy online trên mạng Internet cho Giảng viên và bạn bè truy cập mọi lúc mọi nơi mà không cần bật máy tính, nhóm có thể lựa chọn 1 trong 2 phương án deploy hiện đại:

---

### 🌟 PHƯƠNG ÁN 1: DEPLOY MIỄN PHÍ VỚI VERCEL + RENDER + MONGODB ATLAS (KHUYÊN DÙNG)

Mô hình kiến trúc tách rời đám mây (Cloud Serverless Architecture):
- **Database:** MongoDB Atlas (Cloud Database miễn phí 512MB).
- **Backend:** Render.com (Web Service chạy Node.js/TypeScript).
- **Frontend:** Vercel.com (Nền tảng Cloud hàng đầu cho React/Vite).

#### Bước 1: Tạo Database MongoDB Atlas Cloud
1. Truy cập [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) và tạo tài khoản miễn phí.
2. Tạo một Cluster miễn phí (M0 Sandbox).
3. Tạo Database User (ví dụ: `lightning_admin` / mật khẩu an toàn).
4. Vào mục **Network Access** ➔ Chọn **Allow Access from Anywhere** (`0.0.0.0/0`).
5. Lấy chuỗi kết nối (Connection String):
   `mongodb+srv://lightning_admin:<password>@cluster0.xxxxx.mongodb.net/lightning_pc_db?retryWrites=true&w=majority`

#### Bước 2: Deploy Backend lên Render
1. Đăng ký tài khoản tại [render.com](https://render.com) bằng tài khoản GitHub.
2. Chọn **New +** ➔ **Web Service** ➔ Kết nối tới GitHub Repository của nhóm.
3. Cấu hình thông số:
   - **Root Directory:** `backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm run start`
4. Cấu hình biến môi trường (Environment Variables) trong tab **Environment**:
   - `NODE_ENV`: `production`
   - `PORT`: `5000`
   - `MONGO_URI`: *(Dán chuỗi kết nối MongoDB Atlas ở Bước 1)*
   - `JWT_SECRET`: `lightningpc_super_secret_jwt_key_2026_hoangducthien`
   - `JWT_EXPIRES_IN`: `7d`
5. Bấm **Create Web Service**. Sau khi build xong, bạn sẽ nhận được đường link API dạng:  
   `https://lightningpc-backend.onrender.com`
6. Chạy nạp dữ liệu một lần bằng cách mở tab **Shell** trên Render và gõ:  
   `npm run data:import`

#### Bước 3: Deploy Frontend lên Vercel
1. Truy cập [vercel.com](https://vercel.com) và đăng nhập bằng GitHub.
2. Bấm **Add New...** ➔ **Project** ➔ Import repository của nhóm.
3. Cấu hình thông số:
   - **Root Directory:** Chọn `frontend`.
   - **Framework Preset:** `Vite`.
4. Trong mục **Environment Variables**, thêm biến:
   - Tên biến: `VITE_API_URL`
   - Giá trị: `https://lightningpc-backend.onrender.com/api` *(Link backend vừa tạo ở Bước 2)*
5. Bấm **Deploy**. Trong vòng 1 phút, bạn sẽ nhận được đường link trang web trực tiếp:  
   `https://lightning-pc.vercel.app`

---

### 🖥️ PHƯƠNG ÁN 2: DEPLOY ALL-IN-ONE TRÊN VPS LINUX (UBUNTU) VỚI DOCKER & NGINX
*(Phương án nâng cao đạt điểm 10 tuyệt đối cho Đồ án Tốt nghiệp)*

Nếu nhóm thuê một máy chủ ảo VPS (như Linode, DigitalOcean, Vietnix...):
1. **Cài đặt Docker & Docker Compose trên VPS Ubuntu:**
   ```bash
   sudo apt update && sudo apt install docker.io docker-compose -y
   ```
2. **Kéo code từ GitHub về VPS:**
   ```bash
   git clone <URL_GITHUB> && cd "PC_Builder - Project FullStack"
   ```
3. **Cấu hình Nginx làm Reverse Proxy:**
   - Cổng 80/443 điều hướng về:
     - `/` ➔ Frontend container (Port 5173 hoặc thư mục build tĩnh).
     - `/api` ➔ Backend container (Port 5000).
4. **Cài đặt chứng chỉ bảo mật SSL HTTPS miễn phí với Certbot:**
   ```bash
   sudo apt install certbot python3-certbot-nginx -y
   sudo certbot --nginx -d tenmiencuanhom.vn
   ```
5. Website hoạt động vĩnh viễn với tên miền riêng và ổ khóa xanh bảo mật HTTPS chuẩn doanh nghiệp!

---

### 🏆 TỔNG KẾT
Dự án **Lightning PC** đã hoàn thiện toàn diện cả về chiều sâu kiến trúc công nghệ lẫn độ chỉnh chu về mặt giao diện. Bản báo cáo phân chia công việc và tài liệu hướng dẫn này đáp ứng đầy đủ tất cả các tiêu chí khắt khe nhất của một Bài Tập Lớn / Đồ Án Môn Học đạt điểm tối đa!
