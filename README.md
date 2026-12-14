# ⚡ LIGHTNING PC - E-COMMERCE & PC BUILDER PLATFORM (100% FULLSTACK TYPESCRIPT)

> **Tác giả / Lập trình viên:** Hoàng Đức Thiện  
> **Thư mục gốc dự án:** `thay đổi khi tạo thư mục mới (lưu ý phần này)`  
> **Kiến trúc:** Clean Architecture Fullstack (React 19 + Node.js Express 5 + **100% TypeScript** + Docker MongoDB)  
> **Định hướng nâng cấp v2.0:** Next.js 15 App Router (SSR & SEO) + NestJS Enterprise (Dependency Injection & DTOs)  
> **Bộ khung giáo trình:** Chuẩn 8 Khối kiến thức Fullstack Developer 2026 (Tác giả An Nguyễn Văn - TAT Team)  
> **Mục tiêu:** Nền tảng Thương Mại Điện Tử & Hệ Thống Tự Xây Dựng Cấu Hình PC Chuyên Nghiệp. Được xây dựng làm **mã nguồn mẫu chuẩn (blueprint reference)** phục vụ học tập hiểu bản chất, nộp bài tập lớn môn Lập trình Web (10/10 điểm), bảo vệ Đồ án tốt nghiệp xuất sắc và ghi điểm tuyệt đối trong CV phỏng vấn.

---

## 🛠️ CÔNG NGHỆ SỬ DỤNG (TECH STACK MATRIX)

| Tầng / Phân hệ | Phiên bản Hiện tại (v1.0 Core) | Định hướng Nâng cấp (v2.0 Enterprise) | Vai trò & Giá trị kỹ thuật |
| :--- | :--- | :--- | :--- |
| **Frontend Core** | **React 19 + Vite 8** | **Next.js 15 (App Router)** | Single Page Application (v1.0) ➔ Server-Side Rendering (SSR) tối ưu SEO E-commerce (v2.0) |
| **Ngôn ngữ Frontend** | **100% TypeScript (`.tsx`, `.ts`)** | **100% TypeScript Strict** | Kiểm soát kiểu chặt chẽ, gợi ý code tự động, triệt tiêu lỗi runtime |
| **Quản lý Trạng Thái** | **Context API + Custom Hooks** | **Context + Server Actions** | Quản trị Auth, Giỏ hàng, PC Builder và Dark/Light Mode tập trung |
| **Định tuyến (Routing)** | **React Router v7** | **Next.js File-system Routing** | Điều hướng Client-side (v1.0) ➔ Routing lồng nhau (`app/layout.tsx`, `page.tsx`) (v2.0) |
| **Giao tiếp API** | **Axios (Service Layer)** | **Axios / Native Fetch Caching** | Đóng gói API riêng biệt, tự động đính kèm JWT Bearer Token |
| **UI & Styling** | **Vanilla CSS Design Tokens** | **Tailwind CSS / Vanilla CSS** | Thiết kế High-Tech Cyber Gaming, Dark/Light Mode mượt mà, Glassmorphism |
| **Backend Runtime** | **Node.js + Express 5** | **NestJS Enterprise** | RESTful MVC nhẹ (v1.0) ➔ Kiến trúc Hướng đối tượng (OOP), Dependency Injection (v2.0) |
| **Cơ sở dữ liệu** | **MongoDB + Mongoose 9** | **MongoDB / PostgreSQL (Prisma)** | Lưu trữ Document JSON linh hoạt: Users, Products, 11 nhóm Components |
| **DevOps / Container** | **Docker & Docker Compose** | **Docker Multi-stage + Nginx** | Container `lightningpc_mongodb` cổng 27017, đảm bảo chạy đồng nhất dev đến prod |
| **Bảo mật & Phân quyền** | **JWT Token + Bcryptjs** | **JWT + Refresh Token + Guards** | Băm mật khẩu 1 chiều, xác thực phân quyền 2 cấp: `admin` & `user` |
| **Kiểm thử API** | **Postman Collection** | **Postman + Swagger OpenAPI** | `LightningPC_Postman_Collection.json` test sẵn 100% các luồng API |

---

## 📚 1. BẢN ĐỒ 8 TRỤ CỘT FULLSTACK DEVELOPER 2026
*(Đối chiếu trực tiếp với mã nguồn dự án Lightning PC theo khung chuẩn tác giả An Nguyễn Văn)*

```text
[1. HTML & CSS Core]     ➔ Semantic tags, CSS Variables (:root), Flexbox/Grid, Dark/Light Theme
[2. JS & TS System]       ➔ ES6+, Async/Await, Strict TypeScript, Interface mở rộng, Generic
[3. Modern Frontend]     ➔ React 19 (v1.0) ➔ Nâng cấp Next.js 15 App Router SSR/SEO (v2.0)
[4. Backend & REST API]  ➔ Express 5 Clean MVC (v1.0) ➔ Nâng cấp NestJS Enterprise Module (v2.0)
[5. Database & Data]     ➔ Docker MongoDB, Mongoose 9 Schema, quan hệ linh kiện PC Builder
[6. Bảo Mật & Auth]      ➔ Bcrypt hashing, JWT Bearer Token, Phân quyền RBAC (Admin VIP vs User)
[7. DevOps & Tools]      ➔ Docker Compose, Git Workflow, Postman API Testing Collection
[8. SEO & Performance]   ➔ Core Web Vitals, Responsive không tràn, ErrorBoundary chống màn hình trắng
```

---

## 📌 2. CẤU TRÚC DỰ ÁN MẪU CHUẨN (PROJECT BLUEPRINT TREE)

```text
PC_Builder - Project FullStack/
│
├── AGENTS.md                                # Bản hướng dẫn bối cảnh & quy tắc sư phạm cho AI Agent
├── docker-compose.yml                       # Khởi chạy Container MongoDB ngầm cổng 27017
├── LightningPC_Postman_Collection.json      # Bộ sưu tập test API hoàn chỉnh trên Postman
├── README.md                                # Tài liệu kiến trúc, hướng dẫn và form chuẩn học tập
├── README_BAITAPLON.md                      # Báo cáo phân chia công việc nhóm 3 người & Hướng dẫn Deploy
│
├── backend/                                 # 🚀 TẦNG BACKEND (TypeScript + Express 5, Port 5000)
│   ├── src/
│   │   ├── config/
│   │   │   └── db.ts                        # Kết nối MongoDB qua Mongoose với xử lý ngắt kết nối
│   │   ├── models/                          # Khai báo Mongoose Schema & Model chuẩn TypeScript
│   │   │   ├── User.ts                      # Tài khoản người dùng, mã hóa mật khẩu bcrypt, phân quyền
│   │   │   ├── Product.ts                   # Sản phẩm PC & Laptop hoàn chỉnh
│   │   │   └── Component.ts                 # 11 nhóm linh kiện phục vụ PC Builder
│   │   ├── controllers/                     # Tầng xử lý nghiệp vụ (Business Logic Controllers)
│   │   │   ├── authController.ts            # Đăng ký, Đăng nhập, Profile cá nhân, Danh sách thành viên
│   │   │   ├── productController.ts         # Full CRUD PC & Laptop (Admin mới được thêm/sửa/xóa)
│   │   │   └── builderController.ts         # Lấy linh kiện PC Builder hỗ trợ lọc đa thương hiệu cộng dồn
│   │   ├── routes/                          # Định tuyến API RESTful
│   │   │   ├── authRoutes.ts                # Tuyến /api/auth (register, login, me, users)
│   │   │   ├── productRoutes.ts             # Tuyến /api/products (danh sách, phân loại, chi tiết, CRUD)
│   │   │   └── builderRoutes.ts             # Tuyến /api/builder (toàn bộ linh kiện hoặc theo loại)
│   │   ├── middlewares/                     # Trạm kiểm soát an ninh & xử lý trung gian
│   │   │   ├── authMiddleware.ts            # Xác thực JWT Token (protect) & kiểm tra quyền Admin (authorize)
│   │   │   ├── logger.ts                    # Ghi log mọi request (Method, URL, Timestamp)
│   │   │   └── errorHandler.ts              # Bắt lỗi tập trung (Global Error Handler)
│   │   ├── utils/
│   │   │   └── apiHelpers.ts                # Hàm tiện ích lọc tìm kiếm, khoảng giá, sắp xếp
│   │   ├── data/                            # Dữ liệu mẫu khởi tạo hệ thống ban đầu
│   │   │   ├── pcs.ts                       # Danh sách PC Gaming & Workstation
│   │   │   ├── laptops.ts                   # Danh sách Laptop Gaming & Doanh nhân
│   │   │   └── components.ts                # Kho linh kiện phong phú: CPU, VGA, Mainboard, RAM...
│   │   ├── seeder.ts                        # Script tự động nạp dữ liệu mẫu vào MongoDB (`npm run data:import`)
│   │   ├── seedUsers.js                     # Script hỗ trợ nạp nhanh tài khoản Admin test
│   │   └── server.ts                        # Entrypoint khởi động HTTP Server và CORS
│   ├── dist/                                # Thành phẩm JavaScript sau khi chạy `npm run build`
│   ├── tsconfig.json                        # Cấu hình TypeScript compiler backend
│   ├── package.json                         # Scripts: dev (tsx watch), build (tsc), data:import
│   └── .env                                 # Biến môi trường kết nối MongoDB và JWT Secret
│
└── frontend/                                # 💻 TẦNG FRONTEND (React 19 + TypeScript + Vite, Port 5173)
    ├── src/
    │   ├── types/
    │   │   └── index.ts                     # Định nghĩa Interfaces: User, Product, Component, CartItem...
    │   ├── services/                        # Tầng gọi API tách biệt hoàn toàn với Giao diện (Service Layer)
    │   │   ├── axiosClient.ts               # Axios instance tự động đính kèm Bearer JWT Token từ LocalStorage
    │   │   ├── authService.ts               # API đăng nhập, đăng ký, lấy thông tin cá nhân, danh sách user
    │   │   ├── productService.ts            # API lấy danh sách PC, Laptop, xem chi tiết, thêm, cập nhật, xóa
    │   │   └── builderService.ts            # API nạp linh kiện PC Builder
    │   ├── context/                         # State Management toàn cục bằng React Context API
    │   │   ├── AuthContext.tsx              # Quản lý người dùng, trạng thái login, token, nhận diện ADMIN VIP
    │   │   ├── CartContext.tsx              # Quản lý Giỏ hàng mua sắm (thêm, sửa số lượng, xóa, tổng tiền)
    │   │   ├── BuilderContext.tsx           # Quản lý cấu hình 11 linh kiện máy tính đang tự lắp ráp
    │   │   └── ThemeContext.tsx             # Quản lý chế độ sáng/tối (Dark/Light Mode) lưu vào LocalStorage
    │   ├── hooks/                           # Custom React Hooks chuẩn mẫu
    │   │   ├── useAuth.ts                   # Hook truy cập nhanh thông tin đăng nhập & quyền hạn
    │   │   ├── useCart.ts                   # Hook thao tác giỏ hàng nhanh
    │   │   ├── useBuilder.ts                # Hook quản lý linh kiện PC đang ráp
    │   │   ├── useCountdown.ts              # Hook đếm ngược thời gian Flash Sale tự động
    │   │   └── useTheme.ts                  # Hook đọc và chuyển đổi Dark/Light mode
    │   ├── lib/                             # Thư viện tiện ích và hằng số
    │   │   ├── constants.ts                 # Danh mục linh kiện, thương hiệu, banner cấu hình tĩnh
    │   │   └── formatters.ts                # Hàm định dạng tiền tệ VND (`10.000.000 ₫`) chuẩn Việt Nam
    │   ├── components/                      # Các thành phần giao diện tái sử dụng (Modular Components)
    │   │   ├── common/
    │   │   │   ├── Header.tsx               # Logo, Tìm kiếm thông minh, Nút Quản Trị, User Badge ADMIN VIP
    │   │   │   ├── Navbar.tsx               # Thanh điều hướng danh mục chính
    │   │   │   ├── MegaMenu.tsx             # Menu thả đa cấp hiển thị danh mục và thương hiệu phong phú
    │   │   │   ├── Footer.tsx               # Thông tin Hoàng Đức Thiện, showroom, bảo hành & chính sách
    │   │   │   ├── FlashSaleBanner.tsx      # Thanh đồng hồ đếm ngược Flash Sale rực rỡ
    │   │   │   ├── SkyscraperBanners.tsx    # 2 banner sườn phong cách thương mại điện tử chuyên nghiệp
    │   │   │   ├── ErrorBoundary.tsx        # Trạm đón bắt lỗi React UI, ngăn ngừa hoàn toàn màn hình trắng
    │   │   │   └── ProtectedRoute.tsx       # Trạm gác bảo vệ tuyến đường Admin, chặn user thường truy cập
    │   │   ├── home/
    │   │   │   └── HeroBannerSlider.tsx     # Slider trình chiếu banner công nghệ nổi bật ở Trang chủ
    │   │   ├── product/
    │   │   │   └── ProductCard.tsx          # Thẻ hiển thị sản phẩm PC/Laptop chuẩn e-commerce
    │   │   └── cart/
    │   │       └── CartModal.tsx            # Drawer giỏ hàng trượt mượt mà từ cạnh phải
    │   ├── pages/                           # Các màn hình trang web (Page Views)
    │   │   ├── HomePage.tsx                 # Trang chủ: Hero banner, PC nổi bật, Laptop hot, Teaser Build PC
    │   │   ├── PCPage.tsx                   # Danh mục PC Gaming & Đồ họa kèm bộ lọc nâng cao
    │   │   ├── LaptopPage.tsx               # Danh mục Laptop Gaming & Doanh nhân kèm bộ lọc nâng cao
    │   │   ├── ComponentsPage.tsx           # Trang khám phá kho linh kiện máy tính rời
    │   │   ├── BuilderPage.tsx              # 🛠️ TRANG TỰ BUILD PC (Lọc thương hiệu cộng dồn, tính tổng tiền)
    │   │   ├── ProductDetailPage.tsx        # Trang xem chi tiết cấu hình, thông số kỹ thuật và mua hàng
    │   │   ├── LoginPage.tsx                # Trang Đăng nhập (có nút điền nhanh tài khoản Admin VIP / User)
    │   │   ├── RegisterPage.tsx             # Trang Đăng ký thành viên mới
    │   │   └── AdminPage.tsx                # 👑 BẢNG QUẢN TRỊ ADMIN (KPI thời gian thực, CRUD sản phẩm, QL User)
    │   ├── App.tsx                          # Router toàn cục bọc trong các State Provider
    │   ├── main.tsx                         # Điểm neo kích hoạt React 19 vào `#root`
    │   ├── vite-env.d.ts                    # Khai báo kiểu môi trường của Vite
    │   └── index.css                        # Hệ thống Design Tokens CSS (High-Tech Gaming & Dark/Light Mode)
    ├── tsconfig.json                        # Cấu hình TypeScript compiler cho React 19
    ├── vite.config.ts                       # Cấu hình bundler Vite và port dev
    └── package.json
```

---

## 📡 3. DANH MỤC API BACKEND HOÀN CHỈNH (API SPECIFICATION)

Base URL: `http://localhost:5000/api`

### 1. Xác thực & Tài khoản (`/api/auth`)
| Phương thức | Đường dẫn | Quyền truy cập | Chức năng | Body / Tham số |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Đăng ký tài khoản mới | `{ name, email, password }` |
| `POST` | `/api/auth/login` | Public | Đăng nhập hệ thống | `{ email, password }` ➔ Trả về JWT Token & Role |
| `GET` | `/api/auth/me` | User / Admin | Lấy thông tin tài khoản hiện tại | Header: `Authorization: Bearer <Token>` |
| `GET` | `/api/auth/users` | **Admin Only** | Lấy toàn bộ danh sách thành viên | Header: `Authorization: Bearer <Admin_Token>` |

### 2. Quản lý Sản phẩm (`/api/products`)
| Phương thức | Đường dẫn | Quyền truy cập | Chức năng | Body / Tham số |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | Public | Lấy toàn bộ sản phẩm | Hỗ trợ query: `?category=pc&brand=asus` |
| `GET` | `/api/products/pcs` | Public | Lấy danh sách máy bộ PC Gaming | Query: `sort, minPrice, maxPrice` |
| `GET` | `/api/products/laptops` | Public | Lấy danh sách Laptop | Query: `sort, minPrice, maxPrice` |
| `GET` | `/api/products/:id` | Public | Xem chi tiết 1 sản phẩm | Tham số `:id` |
| `POST` | `/api/products` | **Admin Only** | Thêm mới sản phẩm vào Database | `{ name, code, category, brand, price, originalPrice, specs, image }` |
| `PUT` | `/api/products/:id` | **Admin Only** | Cập nhật thông tin sản phẩm | Các trường cần cập nhật |
| `DELETE` | `/api/products/:id` | **Admin Only** | Xóa vĩnh viễn sản phẩm khỏi DB | Tham số `:id` |

### 3. Công cụ Xây dựng Cấu hình (`/api/builder`)
| Phương thức | Đường dẫn | Quyền truy cập | Chức năng | Body / Tham số |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/builder/components` | Public | Lấy toàn bộ 11 nhóm linh kiện | Tự động phân loại theo `type` |
| `GET` | `/api/builder/components/:type` | Public | Lấy linh kiện theo nhóm (cpu, vga...) | Tham số `:type` (ví dụ: `cpu`, `ram`) |

---

## 🚀 4. HƯỚNG DẪN KHỞI CHẠY DỰ ÁN CÓ SẴN (QUICK START)

### Bước 1: Khởi chạy Database MongoDB bằng Docker
Mở PowerShell tại thư mục gốc dự án:
```bash
docker compose up -d
```
Container `lightningpc_mongodb` sẽ tự động khởi động ngầm trên cổng `27017` với Database `lightning_pc_db`.

### Bước 2: Khởi động Backend (Port 5000)
Mở một cửa sổ Terminal:
```bash
cd backend
npm install            # Cài đặt thư viện nếu mới tải mã nguồn
npm run data:import    # Nạp toàn bộ dữ liệu mẫu (sản phẩm, linh kiện, admin) vào MongoDB
npm run dev            # Chạy máy chủ Express với tsx watch tại http://localhost:5000
```

### Bước 3: Khởi động Frontend (Port 5173)
Mở một cửa sổ Terminal riêng biệt:
```bash
cd frontend
npm install            # Cài đặt thư viện nếu mới tải mã nguồn
npm run dev            # Chạy máy chủ phát triển Vite tại http://localhost:5173
```

---

## 🔑 5. TÀI KHOẢN MẪU & KỊCH BẢN KIỂM THỬ (TEST SCENARIOS)

Tại trang Đăng nhập (`http://localhost:5173/login`), bạn có thể sử dụng các nút bấm **Điền nhanh** tiện lợi:

| Vai trò | Email đăng nhập | Mật khẩu | Quyền hạn (Role) | Chức năng và Kịch bản kiểm thử |
| :--- | :--- | :--- | :--- | :--- |
| 👑 **Quản trị viên (Admin)** | `admin@lightningpc.vn` | `admin123456` | **`admin`** | Nhận huy hiệu **ADMIN VIP**, xuất hiện nút **⚙️ Quản Trị** trên Header, truy cập toàn quyền vào `/admin`, xem KPI doanh số, thực hiện Full CRUD Thêm/Xóa sản phẩm trực tiếp vào MongoDB, duyệt danh sách User. |
| 👤 **Khách hàng (User)** | `user@gmail.com` | `user123456` | **`user`** | Duyệt xem sản phẩm, thêm hàng vào giỏ, tự do ráp cấu hình PC Builder. **Nếu cố tình truy cập vào `/admin`**, hệ thống `ProtectedRoute` sẽ tự động chặn lại và cảnh báo chuyển hướng về trang chủ. |

---

## 🏛️ 6. LỘ TRÌNH NÂNG CẤP KIẾN TRÚC DOANH NGHIỆP v2.0 (NEXT.JS + NESTJS ROADMAP)

Để phục vụ **Bảo vệ Đồ án tốt nghiệp đạt điểm tối đa** và **ghi điểm tuyệt đối trong CV phỏng vấn**, dự án có sẵn kế hoạch di chuyển kiến trúc (Architecture Migration) từ v1.0 lên v2.0:

### 1. Bảng đối chiếu chuyển đổi Express ➔ NestJS (Backend)
| Khái niệm trong Express 5 | Tương đương trong NestJS Enterprise | Cách áp dụng vào dự án |
| :--- | :--- | :--- |
| `routes/productRoutes.ts` | `@Controller('products')` | Khai báo Controller với các Decorator `@Get()`, `@Post()`, `@Delete(':id')` |
| `controllers/productController.ts` | `@Injectable() class ProductService` | Tách rời nghiệp vụ xử lý DB vào Service, tiêm qua Constructor (Dependency Injection) |
| `middlewares/authMiddleware.ts` | `@UseGuards(JwtAuthGuard, RolesGuard)` | Dùng Guard và Metadata Decorator `@Roles('admin')` thay cho middleware thuần |
| Kiểm tra `req.body` thủ công | **DTO (Data Transfer Object)** | Dùng `class-validator`: `@IsString()`, `@IsNumber()`, `@Min(0)` tự động báo lỗi 400 |
| File Postman thủ công | **`@nestjs/swagger`** | Tự động sinh trang tài liệu kiểm thử tương tác tại `http://localhost:5000/api/docs` |

### 2. Bảng đối chiếu chuyển đổi React + Vite ➔ Next.js 15 (Frontend)
| Thành phần trong React 19 SPA | Tương đương trong Next.js App Router | Lợi ích đạt được |
| :--- | :--- | :--- |
| `react-router-dom` (`<Routes>`, `<Route>`) | **File-system Routing** (`app/pc/page.tsx`) | Cấu trúc thư mục tương ứng trực tiếp với URL, hỗ trợ `layout.tsx` lồng nhau |
| Client-Side Fetching trong `useEffect` | **Server Component Data Fetching** | Fetch trực tiếp dữ liệu từ Database/API ngay trên Server mà không làm nặng Client JS bundle |
| Tiêu đề trang cố định | `export async function generateMetadata()` | Tạo thẻ Open Graph, Title, Meta Description động theo từng bộ PC để chia sẻ Facebook, Zalo |
| Giao diện tải dữ liệu | `loading.tsx` & React Suspense | Tự động hiển thị Skeleton UI trong khi server đang xử lý dữ liệu |
| Các trang có tương tác (`CartModal`, `Builder`) | Thêm chỉ thị `'use client'` ở đầu file | Tách bạch rõ ranh giới Client/Server, tối ưu thời gian tải trang ban đầu (FCP) |

---

## 🎓 7. TRIẾT LÝ HỌC TẬP: HIỂU BẢN CHẤT & RANH GIỚI TỰ CODE VS DÙNG AI

Dự án này được thiết kế để bạn **vừa làm vừa học song song** nhằm hiểu thấu đáo bản chất thực sự của một hệ thống Web hoạt động như thế nào:

### 1. Luồng dữ liệu bản chất (The Real Web Life Cycle):
```text
[Người dùng click] ➔ [Frontend gửi Axios Request] ➔ [Mạng Internet / HTTP]
       ↓
[Server Port 5000 đón nhận] ➔ [Middleware kiểm tra Token] ➔ [Controller xử lý logic]
       ↓
[Mongoose ODM truy vấn Database MongoDB] ➔ [Server đóng gói JSON Response]
       ↓
[Frontend nhận JSON lưu vào State Context] ➔ [React Virtual DOM render lại màn hình]
```

### 2. Phân định rõ ràng: Tự Viết Tay vs Sử Dụng AI:
- ✍️ **PHẦN BẮT BUỘC PHẢI TỰ GÕ CODE (ĐỂ QUEN TAY & NHỚ BẢN CHẤT):**
  - Viết Mongoose Schema, Model và Interface TypeScript.
  - Viết logic hàm trong Controller và Middleware Express/Nest.
  - Viết hàm gọi API trong Service Layer và State trong React Context.
  - Tự gõ cấu trúc Component và các hàm xử lý sự kiện (Handlers).
- 🤖 **PHẦN CÓ THỂ ĐỂ AI SINH HỖ TRỢ (SAU KHI BẠN ĐÃ HIỂU RÕ NÓ ĐỂ LÀM GÌ):**
  - Dữ liệu mẫu lớn (hàng trăm linh kiện, PC trong `data/`).
  - Các khối CSS hiệu ứng phức tạp (Glassmorphism, animations).
  - Các hàm tiện ích thuần túy (format VND, tính toán đơn giản).
  - Tệp boilerplate cấu hình (`.env.example`, `docker-compose.yml`).

### 3. Quy trình 4 bước trước khi gõ code:
Trước khi tạo bất kỳ file nào (ví dụ `authController.ts`):
1. **Nêu mục đích:** File này sinh ra để làm gì trong web?
2. **Nêu logic:** Dữ liệu vào thế nào, xử lý ra sao, trả về cái gì?
3. **Giải thích tham số:** `req`, `res`, các kiểu dữ liệu đóng vai trò gì?
4. **Cung cấp mẫu chuẩn:** Người học tự tay gõ vào theo hướng dẫn.

### 4. Quy tắc cấm cài sẵn toàn bộ (No Auto-scaffolding) & Học qua từng gói NPM:
- AI Agent tuyệt đối không tự động chạy ngầm cài đặt toàn bộ mọi thứ.
- Khi cài bất kỳ thư viện nào (`express`, `mongoose`, `cors`, `dotenv`, `jsonwebtoken`, `bcryptjs`, `tsx`, `@types/...`), AI bắt buộc phải:
  - Phân tích thư viện đó là gì, giải quyết bài toán gì trong hệ thống.
  - Phân biệt rõ `dependencies` (thư viện chạy thực tế) vs `devDependencies` (`-D` chỉ dùng lúc viết code).
  - Đưa lệnh để người học tự gõ vào terminal, quan sát sự thay đổi trong file `package.json` rồi mới sang bước tiếp theo.

---

## 💡 8. QUY ƯỚC & NGUYÊN TẮC THIẾT KẾ ĐẠT CHUẨN ĐỒ ÁN (BEST PRACTICES)

1. **Kiến trúc Tách biệt (Separation of Concerns):**
   - Không gọi trực tiếp `axios.get()` bên trong UI Component. Mọi API call nằm trong `src/services/`.
2. **Cấu trúc Component React Chuẩn Mực:**
   - Tuần tự: `Imports` ➔ `Component Definition` ➔ `State` ➔ `Side Effects` ➔ `Handlers` ➔ `Render JSX`.
3. **Phòng vệ chống Lỗi Trang Trắng (Zero Blank Screen):**
   - Bọc toàn bộ ứng dụng bằng `<ErrorBoundary>`. Nếu một component gặp ngoại lệ bất ngờ, giao diện thân thiện sẽ hiện ra thay vì làm sập trang web.
4. **Kiểm tra Mảng An Toàn (Defensive Programming):**
   - Mọi thao tác `.map()`, `.filter()` trên dữ liệu API luôn kiểm tra `Array.isArray(data) ? data : []`.
5. **Chế độ Sáng / Tối Đồng Bộ (Dark / Light Theme Engine):**
   - Quản lý bằng CSS Variables (`var(--bg-primary)`, `var(--text-primary)`), nhớ lựa chọn qua `localStorage`.

---

## 🏗️ 9. HƯỚNG DẪN KHỞI TẠO DỰ ÁN MỚI TỪ CON SỐ 0 (SCAFFOLDING PLAYBOOK)

```bash
# 1. Khởi tạo Thư mục & Database
mkdir My_New_Project && cd My_New_Project
mkdir backend frontend
# Tạo file docker-compose.yml và chạy MongoDB cổng 27017:
docker compose up -d

# 2. Cấu hình Backend (TypeScript + Express 5)
cd backend && npm init -y
npm install express mongoose dotenv cors bcryptjs jsonwebtoken
npm install -D typescript tsx @types/node @types/express @types/cors @types/bcryptjs @types/jsonwebtoken
npx tsc --init
mkdir src && cd src && mkdir config models controllers routes middlewares utils data

# 3. Cấu hình Frontend (React 19 + TypeScript + Vite)
cd ../../frontend
npm create vite@latest . -- --template react-ts
npm install && npm install react-router-dom axios lucide-react
cd src && mkdir types services context hooks lib pages components
cd components && mkdir common home product cart

# 4. Trình tự phát triển tính năng (The Golden Sequence)
# Model ➔ Controller ➔ Route ➔ Postman Test ➔ Service Layer ➔ UI Component
```

---

## 🤖 10. CÁCH LÀM VIỆC VÀ HỌC TẬP CÙNG AI TRONG PHIÊN CHAT MỚI

1. File **`AGENTS.md`** tại thư mục gốc là bản hợp đồng nguyên tắc. Khi mở dự án mới, hãy copy `AGENTS.md` sang để AI tự động đóng vai trò là **Người thầy / Gia sư công nghệ**.
2. **Cách yêu cầu AI giảng dạy theo triết lý hiểu bản chất:**
   - Yêu cầu giải thích: *"Trước khi viết file này, hãy nói cho tôi file này làm gì và logic xử lý ra sao?"*
   - Hỏi lý do: *"Tại sao ở đây dùng Interface mở rộng thay vì Type?"*
   - Tự tay gõ: Nhờ AI đưa khung và giải thích từng dòng để bạn tự gõ vào IDE.
