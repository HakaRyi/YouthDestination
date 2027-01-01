-- Enable PostGIS for spatial queries (geography(Point, 4326) + GiST indexes)
CREATE EXTENSION IF NOT EXISTS postgis;
