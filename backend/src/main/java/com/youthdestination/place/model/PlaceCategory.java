package com.youthdestination.place.model;

public enum PlaceCategory {
    CAFE("Cà phê"),
    FOOD("Ẩm thực"),
    SIGHTSEEING("Tham quan"),
    CLOUD_HUNTING("Săn mây"),
    NIGHT_MARKET("Chợ đêm"),
    STAY("Lưu trú");

    private final String label;

    PlaceCategory(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
