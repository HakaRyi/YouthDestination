-- Bước 1A: Tạo bảng places (Kho địa điểm Đà Lạt) + Seed 12 địa điểm tiêu biểu
-- Lưu ý PostGIS: dùng geography(Point, 4326) để ST_DWithin / ST_Distance tính chuẩn theo MÉT
-- Lưu ý thứ tự tọa độ: ST_MakePoint(longitude, latitude) — KINH ĐỘ trước, VĨ ĐỘ sau

CREATE TABLE places (
    id            UUID PRIMARY KEY,
    slug          VARCHAR(160) NOT NULL UNIQUE,
    name          VARCHAR(200) NOT NULL,
    category      VARCHAR(40)  NOT NULL,
    ward_area     VARCHAR(80)  NOT NULL,
    address       VARCHAR(300) NOT NULL,
    description   TEXT,
    location      geography(Point, 4326) NOT NULL,
    price_min     BIGINT,
    price_max     BIGINT,
    opening_hours VARCHAR(80),
    tags          TEXT[]       NOT NULL DEFAULT '{}',
    image_url     VARCHAR(500),
    avg_rating    NUMERIC(2,1) NOT NULL DEFAULT 0.0,
    status        VARCHAR(20)  NOT NULL DEFAULT 'APPROVED',
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- Chỉ mục không gian GiST tăng tốc truy vấn bán kính ST_DWithin & sắp xếp KNN (<->)
CREATE INDEX idx_places_location ON places USING GIST (location);
-- Chỉ mục GIN tăng tốc lọc theo mảng tags (vd: 'săn mây', 'mở khuya')
CREATE INDEX idx_places_tags ON places USING GIN (tags);
CREATE INDEX idx_places_ward_area ON places (ward_area);
CREATE INDEX idx_places_category ON places (category);

INSERT INTO places (
    id, slug, name, category, ward_area, address, description,
    location, price_min, price_max, opening_hours, tags, image_url, avg_rating, status
) VALUES
-- 1. Trung tâm – Hồ Xuân Hương
(
    '01950000-0000-7000-8000-000000000002',
    'lau-ga-la-e-tao-ngo',
    'Lẩu Gà Lá É Tao Ngộ',
    'FOOD',
    'TRUNG_TAM_HO_XUAN_HUONG',
    '5 Đường 3/4, Phường 3, Đà Lạt',
    'Nồi lẩu nóng hổi thơm mùi lá é, măng tươi và ớt xiêm xanh cực hợp tiết trời se lạnh buổi tối.',
    ST_SetSRID(ST_MakePoint(108.4488, 11.9403), 4326)::geography,
    200000, 350000, '09:00 – 22:00',
    ARRAY['lẩu', 'ăn tối', 'nhóm bạn', 'đặc sản'],
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDwGW4yJGNR3N0wVECBlzDBcBAKCNHOe3PpjXOVSURD16S85uUpwsp-c3gND4cAjnsysJLONmeotuA2fSDau6RNOv1YhCd-E7HFay8BvRs4RII3HEBjzDJTFQaKlZdvjlPoIJNfFipjdk55CsnAg7qalW-e6STMxYgvRQiEnIKUcFHeMbnu8H2Ylqy3KcoomQsbkmYyeqN9d6hGJCyYw1R30yL3T50VMVCsWDGy3cHfhtqPhTrJO1Oj16CMEwSLBmI',
    4.6, 'APPROVED'
),
(
    '01950000-0000-7000-8000-000000000004',
    'banh-can-le-yersin',
    'Bánh Căn Lệ',
    'FOOD',
    'TRUNG_TAM_HO_XUAN_HUONG',
    '27/44 Yersin, Phường 10, Đà Lạt',
    'Quán bánh căn nổi tiếng trong hẻm nhỏ, vỏ giòn rụm ăn kèm xíu mại nóng và nước mắm hành lá.',
    ST_SetSRID(ST_MakePoint(108.4495, 11.9408), 4326)::geography,
    30000, 60000, '06:30 – 10:30',
    ARRAY['ăn sáng', 'đặc sản', 'bình dân'],
    NULL,
    4.5, 'APPROVED'
),
(
    '01950000-0000-7000-8000-000000000005',
    'cho-dem-da-lat',
    'Chợ Đêm Đà Lạt',
    'NIGHT_MARKET',
    'TRUNG_TAM_HO_XUAN_HUONG',
    'Nguyễn Thị Minh Khai, Phường 1, Đà Lạt',
    'Thiên đường ẩm thực đêm với bánh tráng nướng, sữa đậu nành nóng, khoai lang nướng và không khí phố núi.',
    ST_SetSRID(ST_MakePoint(108.4368, 11.9426), 4326)::geography,
    20000, 150000, '17:00 – 23:30',
    ARRAY['mở khuya', 'ăn vặt', 'dạo bộ', 'trung tâm'],
    NULL,
    4.3, 'APPROVED'
),

-- 2. Đồi Chè Cầu Đất – Trại Mát
(
    '01950000-0000-7000-8000-000000000001',
    'tiem-ca-phe-tui-mo-to',
    'Tiệm Cà Phê Túi Mơ To',
    'CAFE',
    'DOI_CHE_CAU_DAT_TRAI_MAT',
    'Hẻm 31 Sào Nam, Phường 11, Đà Lạt',
    'Không gian nhà kính ngập nắng, view thung lũng đèn lồng và vườn cúc họa mi đặc trưng phố núi.',
    ST_SetSRID(ST_MakePoint(108.4737, 11.9571), 4326)::geography,
    50000, 90000, '07:00 – 21:30',
    ARRAY['view đồi thông', 'sống ảo', 'nhà kính', 'hoàng hôn'],
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDMFcteMw1GVKLllNKFyUwjaa8pL0VsdyXZHHOhz7N5ym0qeoAaad9mBQbDeSvbdjp4dVtbYfuZJMHXS6yi0S4YsrIeWFGlC7otskVVnclRtrEiiaUnSbch1jwqEtCfvLQjxtHGZ0I1h4HpoNHTDBbLBp_cYLuY6c1MQ1vf3vCvG84tp2OYeb0Bt6y3WDth_8BYYnEvCp0PKqPmqW7-cEPZnxkFHqohRNDZ03cqC07KBYLXu0Sgl8ViYoSCLXuCZWo',
    4.7, 'APPROVED'
),
(
    '01950000-0000-7000-8000-000000000006',
    'doi-che-cau-dat',
    'Đồi Chè Cầu Đất',
    'CLOUD_HUNTING',
    'DOI_CHE_CAU_DAT_TRAI_MAT',
    'Quốc lộ 20, Xuân Trường, Đà Lạt',
    'Những luống chè xanh mướt bạt ngàn kết hợp tua-bin điện gió và điểm săn mây bình minh nổi tiếng nhất Đà Lạt.',
    ST_SetSRID(ST_MakePoint(108.5620, 11.8690), 4326)::geography,
    0, 50000, '05:00 – 17:30',
    ARRAY['săn mây', 'bình minh', 'có chỗ đậu ô tô', 'check-in'],
    NULL,
    4.8, 'APPROVED'
),
(
    '01950000-0000-7000-8000-000000000007',
    'chua-linh-phuoc-trai-mat',
    'Chùa Linh Phước (Chùa Ve Chai)',
    'SIGHTSEEING',
    'DOI_CHE_CAU_DAT_TRAI_MAT',
    '120 Tự Phước, Trại Mát, Phường 11, Đà Lạt',
    'Công trình kiến trúc khảm sành sứ độc đáo, tượng Quan Thế Âm kết từ hoa bất tử và tháp chuông 7 tầng.',
    ST_SetSRID(ST_MakePoint(108.4998, 11.9437), 4326)::geography,
    0, 0, '07:00 – 17:00',
    ARRAY['tâm linh', 'kiến trúc', 'miễn phí', 'có chỗ đậu ô tô'],
    NULL,
    4.6, 'APPROVED'
),

-- 3. Hồ Tuyền Lâm – Đèo Prenn
(
    '01950000-0000-7000-8000-000000000008',
    'ho-tuyen-lam',
    'Hồ Tuyền Lâm',
    'SIGHTSEEING',
    'HO_TUYEN_LAM_DEO_PRENN',
    'Phường 4, Đà Lạt',
    'Hồ nước phẳng lặng bao quanh bởi rừng thông nguyên sinh, lý tưởng để picnic, chèo SUP hoặc ngắm hoàng hôn.',
    ST_SetSRID(ST_MakePoint(108.4342, 11.8947), 4326)::geography,
    0, 250000, '06:00 – 18:00',
    ARRAY['view hồ', 'picnic', 'chèo SUP', 'thư giãn'],
    NULL,
    4.7, 'APPROVED'
),
(
    '01950000-0000-7000-8000-000000000009',
    'thien-vien-truc-lam',
    'Thiền Viện Trúc Lâm',
    'SIGHTSEEING',
    'HO_TUYEN_LAM_DEO_PRENN',
    'Đường Trúc Lâm Yên Tử, Phường 3, Đà Lạt',
    'Thiền viện lớn trên núi Phụng Hoàng nhìn thẳng xuống Hồ Tuyền Lâm, không gian tĩnh lặng và rợp bóng thông.',
    ST_SetSRID(ST_MakePoint(108.4366, 11.9036), 4326)::geography,
    0, 0, '05:00 – 21:00',
    ARRAY['yên tĩnh', 'tâm linh', 'miễn phí', 'cáp treo'],
    NULL,
    4.7, 'APPROVED'
),

-- 4. Tà Nung – Thác Voi
(
    '01950000-0000-7000-8000-000000000010',
    'me-linh-coffee-garden',
    'Mê Linh Coffee Garden',
    'CAFE',
    'TA_NUNG_THAC_VOI',
    'Tổ 20, Thôn 4, Tà Nung, Đà Lạt',
    'Quán cà phê chồn mở 360 độ giữa đồi cà phê Tà Nung, không khí thoáng đãng rất hợp dừng chân khi đi cung đèo.',
    ST_SetSRID(ST_MakePoint(108.3537, 11.9188), 4326)::geography,
    50000, 120000, '07:00 – 18:00',
    ARRAY['cung đèo', 'view núi', 'cà phê chồn', 'có chỗ đậu ô tô'],
    NULL,
    4.4, 'APPROVED'
),
(
    '01950000-0000-7000-8000-000000000011',
    'thac-voi-ta-nung',
    'Thác Voi',
    'SIGHTSEEING',
    'TA_NUNG_THAC_VOI',
    'Thị trấn Nam Ban, Lâm Hà (tuyến Tà Nung)',
    'Ngọn thác hùng vĩ cao hơn 30m đổ trắng xóa giữa núi rừng, nằm ngay cuối cung đường đèo Tà Nung.',
    ST_SetSRID(ST_MakePoint(108.3340, 11.8255), 4326)::geography,
    30000, 50000, '07:30 – 17:00',
    ARRAY['thiên nhiên', 'thác nước', 'khám phá'],
    NULL,
    4.4, 'APPROVED'
),

-- 5. Làng Cù Lần – Langbiang
(
    '01950000-0000-7000-8000-000000000003',
    'doi-da-phu',
    'Đồi Đa Phú',
    'CLOUD_HUNTING',
    'LANG_CU_LAN_LANGBIANG',
    'Phường 7, Đà Lạt',
    'Điểm đón bình minh và biển mây lý tưởng cách trung tâm 20 phút, đường dễ đi cho nhóm bạn.',
    ST_SetSRID(ST_MakePoint(108.4148, 11.9815), 4326)::geography,
    0, 0, '05:00 – 07:30',
    ARRAY['săn mây', 'cắm trại', 'bình minh', 'view rừng thông'],
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDrX-CyqamOwbtfyIkWM3PnGgbjj3g-HyK_B3vDVygqzuer6TQkWeRj0mh-_Ma-BoxdKxPiKm1IfyOjw0R8dymd0NuVyCuo8JtmF41zHO_n_Ps810vEZCU_Hsxg-hr2hz7qeWD6VLhg-IFqO9EP0lXlrxzn3IOB89kpSwMSUvjAaSjb0CClG2-1kePZYqhGrnad_euZV7xAcpVQxWqr5LC2l0CIdu7FuYTeL43JxTzf2O1PPaFSgw--UclPZb-DcaI',
    4.8, 'APPROVED'
),
(
    '01950000-0000-7000-8000-000000000012',
    'lang-cu-lan',
    'Làng Cù Lần',
    'SIGHTSEEING',
    'LANG_CU_LAN_LANGBIANG',
    'Suối Cạn, Lát, Lạc Dương',
    'Ngôi làng nhỏ nằm lọt thỏm giữa thung lũng rừng thông dưới chân núi Langbiang, thích hợp đi chơi nhóm cả buổi.',
    ST_SetSRID(ST_MakePoint(108.3746, 12.0439), 4326)::geography,
    100000, 150000, '07:00 – 17:00',
    ARRAY['nhóm bạn', 'thung lũng', 'view rừng thông', 'có chỗ đậu ô tô'],
    NULL,
    4.3, 'APPROVED'
);
