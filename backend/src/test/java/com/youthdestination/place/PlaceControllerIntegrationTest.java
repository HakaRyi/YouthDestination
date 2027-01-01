package com.youthdestination.place;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.closeTo;
import static org.hamcrest.Matchers.everyItem;
import static org.hamcrest.Matchers.hasItem;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.not;
import static org.hamcrest.Matchers.notNullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class PlaceControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void listsAllSeededDalatPlaces() throws Exception {
        mockMvc.perform(get("/api/v1/places").param("size", "20"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.success", is(true)))
            .andExpect(jsonPath("$.data.page.totalElements", is(12)))
            .andExpect(jsonPath("$.data.content", hasSize(12)));
    }

    @Test
    void filtersPlacesByRouteArea() throws Exception {
        mockMvc.perform(get("/api/v1/places")
                .param("routeArea", "DOI_CHE_CAU_DAT_TRAI_MAT"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.success", is(true)))
            .andExpect(jsonPath("$.data.page.totalElements", is(3)))
            .andExpect(jsonPath("$.data.content[*].routeArea", everyItem(is("DOI_CHE_CAU_DAT_TRAI_MAT"))));
    }

    @Test
    void findsNearbyPlacesUsingPostgisGeographyInMeters() throws Exception {
        // Tâm: Chợ Đà Lạt / Hồ Xuân Hương (lat=11.9422, lng=108.4375), bán kính 2500m
        mockMvc.perform(get("/api/v1/places")
                .param("lat", "11.9422")
                .param("lng", "108.4375")
                .param("radiusMeters", "2500"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.success", is(true)))
            .andExpect(jsonPath("$.data.content[*].slug", hasItem("cho-dem-da-lat")))
            .andExpect(jsonPath("$.data.content[*].slug", hasItem("lau-ga-la-e-tao-ngo")))
            .andExpect(jsonPath("$.data.content[*].slug", hasItem("banh-can-le-yersin")))
            .andExpect(jsonPath("$.data.content[*].slug", not(hasItem("doi-che-cau-dat"))))
            .andExpect(jsonPath("$.data.content[0].slug", is("cho-dem-da-lat")))
            .andExpect(jsonPath("$.data.content[0].distanceMeters", notNullValue()));
    }

    @Test
    void returnsPlaceDetailBySlug() throws Exception {
        mockMvc.perform(get("/api/v1/places/tiem-ca-phe-tui-mo-to"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.success", is(true)))
            .andExpect(jsonPath("$.data.name", is("Tiệm Cà Phê Túi Mơ To")))
            .andExpect(jsonPath("$.data.category", is("CAFE")))
            .andExpect(jsonPath("$.data.routeArea", is("DOI_CHE_CAU_DAT_TRAI_MAT")))
            .andExpect(jsonPath("$.data.latitude", closeTo(11.9571, 0.0001)))
            .andExpect(jsonPath("$.data.longitude", closeTo(108.4737, 0.0001)));
    }

    @Test
    void returnsNotFoundForUnknownSlug() throws Exception {
        mockMvc.perform(get("/api/v1/places/khong-ton-tai"))
            .andExpect(status().isNotFound())
            .andExpect(jsonPath("$.success", is(false)));
    }

    @Test
    void listsFiveDalatRoutes() throws Exception {
        mockMvc.perform(get("/api/v1/places/routes"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.success", is(true)))
            .andExpect(jsonPath("$.data", hasSize(5)));
    }
}
