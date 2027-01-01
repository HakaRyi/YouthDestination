package com.youthdestination.place.model;

public enum DalatRouteArea {
    TRUNG_TAM_HO_XUAN_HUONG("Trung tâm – Hồ Xuân Hương"),
    DOI_CHE_CAU_DAT_TRAI_MAT("Đồi Chè Cầu Đất – Trại Mát"),
    HO_TUYEN_LAM_DEO_PRENN("Hồ Tuyền Lâm – Đèo Prenn"),
    TA_NUNG_THAC_VOI("Tà Nung – Thác Voi"),
    LANG_CU_LAN_LANGBIANG("Làng Cù Lần – Langbiang");

    private final String label;

    DalatRouteArea(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
