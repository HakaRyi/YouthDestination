# Kiến trúc thư mục YouthDestination (Feature-First)

Tài liệu này tóm tắt chuẩn kiến trúc thư mục đang áp dụng cho **YouthDestination** (Monorepo gồm Backend Spring Boot 4 & Frontend React 19 + TypeScript).

## 1. Cấu trúc gốc (Workspace Root)

```text
YouthDestination/
├── backend/                  # Spring Boot 4.2.1 + Spring Modulith + Flyway + PostGIS
├── frontend/                 # React 19 + TypeScript + Vite 8 + Tailwind CSS v4
├── design-system/            # Design System màu sáng (ui-ux-pro-max)
├── docs/                     # Tài liệu kiến trúc & thiết kế Stitch
├── .env.example              # Mẫu biến môi trường (không commit file .env thật)
├── docker-compose.yml        # PostgreSQL 17 + PostGIS 3.5 local (port 5433)
└── README.md
```

## 2. Backend (`backend/src/main/java/com/youthdestination/`)

Tổ chức theo **Feature-First** kết hợp **Spring Modulith** kiểm tra ranh giới module:

```text
com.youthdestination/
├── BackendApplication.java
├── common/                   # Shared Kernel (OPEN module)
│   ├── config/               # SecurityConfig, WebConfig (VIA_DTO pagination)
│   ├── exception/            # GlobalExceptionHandler, ResourceNotFoundException
│   └── response/             # ApiResponse<T>
├── health/                   # Endpoint kiểm tra trạng thái hệ thống
│   └── controller/
├── place/                    # Kho địa điểm Đà Lạt (PostGIS)
│   ├── model/                # Place, PlaceCategory, DalatRouteArea
│   ├── dto/                  # PlaceSummaryResponse, RouteAreaResponse
│   ├── repository/           # PlaceRepository (ST_DWithin, ST_Distance)
│   ├── service/              # PlaceService (interface)
│   │   └── impl/             # PlaceServiceImpl
│   └── controller/           # PlaceController
├── auth/                     # (Sắp làm - Bước 1C)
├── itinerary/                # (Sắp làm - Chặng 2)
├── budget/                   # (Sắp làm - Chặng 3)
├── journal/                  # (Sắp làm - Chặng 3)
└── memory/                   # (Sắp làm - Chặng 4)
```

### Quy tắc phụ thuộc Backend
- `controller` → `service` (interface) & `dto` (không inject `repository` trực tiếp).
- `service/impl` → `repository` & `model`, đặt `@Transactional(readOnly = true)` ở mức class.
- `common` không phụ thuộc vào bất kỳ feature nào.
- Test đặt phản chiếu package ở `src/test/java/com/youthdestination/<feature>/*IntegrationTest.java`.
- Flyway migration đặt tại `src/main/resources/db/migration/V<N>__<snake_case>.sql` (bất biến sau khi commit).

## 3. Frontend (`frontend/src/`)

```text
frontend/src/
├── app/                      # Khởi tạo ứng dụng (router.tsx)
├── lib/                      # Hạ tầng dùng chung (api.ts)
├── components/
│   └── layout/               # MainLayout.tsx, Navbar.tsx, Footer.tsx
├── features/
│   └── home/
│       ├── types.ts
│       ├── data/             # Dữ liệu mẫu Chặng 0 (dalatSample.ts)
│       ├── components/       # Hero, ExplorePlaces, Itinerary, Budget, Journal, Memories
│       └── pages/            # HomePage.tsx
├── index.css
├── App.tsx
└── main.tsx
```

### Quy tắc phụ thuộc Frontend
- `app/router.tsx` → `features/*/pages` → `features/*/components`
- `features/*/hooks` → `features/*/api.ts` & `types.ts` → `lib/api.ts`
- `lib/` và `components/` không import ngược từ `features/*/pages`.
