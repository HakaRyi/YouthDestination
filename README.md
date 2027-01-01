# YouthDestination — Nền tảng Du lịch Nhóm Đà Lạt

Monorepo cho dự án web hỗ trợ nhóm bạn đi du lịch Đà Lạt: khám phá địa điểm theo cung đường, lên lịch trình nhóm, theo dõi chi tiêu & tối giản nợ nhóm, nhật ký hành trình và lưu giữ kỷ niệm.

## Cấu trúc thư mục (Feature-First)

```text
YouthDestination/
├── backend/                  # Spring Boot 4.2.1 + Spring Modulith + Flyway + PostGIS
│   └── src/main/java/com/youthdestination/
│       ├── common/           # Shared Kernel (config, exception, ApiResponse)
│       ├── health/           # Health check endpoint
│       ├── place/            # Kho địa điểm Đà Lạt (model, dto, repository, service, controller)
│       ├── auth/             # (Bước 1C)
│       ├── itinerary/        # (Chặng 2)
│       ├── budget/           # (Chặng 3)
│       ├── journal/          # (Chặng 3)
│       └── memory/           # (Chặng 4)
├── frontend/                 # React 19 + TypeScript + Vite 8 + Tailwind CSS v4
│   └── src/
│       ├── app/              # Router & app bootstrap
│       ├── lib/              # api.ts helper dùng chung
│       ├── components/       # Layout dùng chung (Navbar, Footer, MainLayout)
│       └── features/         # Feature-First (home/, ...)
├── design-system/            # Design System màu sáng
├── docs/                     # Tài liệu kiến trúc & bản thiết kế Stitch
├── .env.example              # Mẫu biến môi trường
└── docker-compose.yml        # PostgreSQL 17 + PostGIS 3.5 local (port 5433)
```

Chi tiết quy tắc thư mục xem tại [docs/FOLDER_ARCHITECTURE.md](docs/FOLDER_ARCHITECTURE.md).

> **Lưu ý môi trường:** Hiện máy đang cài **JDK 21 LTS (Temurin 21.0.11)** nên `backend/pom.xml` tạm cấu hình `<java.version>21</java.version>` để build & test chạy ngay. Khi cài JDK 25 LTS có thể đổi sang `25`.

## Hướng dẫn chạy

### 1. Khởi động PostgreSQL + PostGIS (port `5433`)
> Mặc định ánh xạ ra cổng `5433` để tránh xung đột với PostgreSQL cài sẵn trên Windows (`5432`).
```powershell
docker compose up -d
docker compose ps
```

### 2. Chạy Backend (Spring Boot 4.2.1)
```powershell
cd backend
.\mvnw.cmd spring-boot:run
```
API chính hiện có:
- `GET http://localhost:8080/api/v1/health`
- `GET http://localhost:8080/api/v1/places`
- `GET http://localhost:8080/api/v1/places/routes`
- `GET http://localhost:8080/api/v1/places?lat=11.9422&lng=108.4375&radiusMeters=2500`

Chạy kiểm thử (gồm kiểm tra ranh giới module Spring Modulith & tích hợp PostGIS):
```powershell
cd backend
.\mvnw.cmd test
```

### 3. Chạy Frontend (React 19 + Vite 8 + Tailwind CSS v4)
```powershell
cd frontend
pnpm dev
```
Mở trình duyệt tại: `http://localhost:5173`
