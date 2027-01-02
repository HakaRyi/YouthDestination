-- Batch 1: Bảng đánh giá địa điểm Đà Lạt (place_reviews) + dữ liệu mẫu
CREATE TABLE place_reviews (
    id            UUID PRIMARY KEY,
    place_id      UUID         NOT NULL REFERENCES places(id) ON DELETE CASCADE,
    author_name   VARCHAR(100) NOT NULL,
    rating        SMALLINT     NOT NULL CHECK (rating BETWEEN 1 AND 5),
    content       TEXT         NOT NULL,
    visited_month SMALLINT     CHECK (visited_month BETWEEN 1 AND 12),
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_place_reviews_place_id ON place_reviews (place_id, created_at DESC);

INSERT INTO place_reviews (id, place_id, author_name, rating, content, visited_month) VALUES
(
    '01950000-0001-7000-8000-000000000001',
    '01950000-0000-7000-8000-000000000001',
    'Linh Chi',
    5,
    'Góc nhà kính đón nắng sáng cực đẹp, đi tầm 8h vắng người chụp hình rất thích.',
    11
),
(
    '01950000-0001-7000-8000-000000000002',
    '01950000-0000-7000-8000-000000000002',
    'Tuấn Kiệt',
    5,
    'Nước dùng ngọt thanh, thêm măng tươi với lá é ăn trời 16 độ hết bài. Nhóm 5 người gọi 2 nồi là no căng.',
    11
),
(
    '01950000-0001-7000-8000-000000000003',
    '01950000-0000-7000-8000-000000000003',
    'Hà My',
    5,
    'Dậy 4h30 chạy lên kịp biển mây trắng xóa, đường bê tông dễ đi hơn Cầu Đất nhiều.',
    12
);
