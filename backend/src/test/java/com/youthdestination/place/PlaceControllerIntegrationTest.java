package com.youthdestination.place;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.hamcrest.Matchers.closeTo;
import static org.hamcrest.Matchers.everyItem;
import static org.hamcrest.Matchers.greaterThanOrEqualTo;
import static org.hamcrest.Matchers.hasItem;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.not;
import static org.hamcrest.Matchers.notNullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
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

    @Test
    @Transactional
    void createsNewPlaceAndGeneratesVietnameseSlug() throws Exception {
        String body = """
            {
              "name": "Cà Phê Đợi Một Người",
              "category": "CAFE",
              "routeArea": "HO_TUYEN_LAM_DEO_PRENN",
              "address": "Tổ dân phố 65, Phường 3, Đà Lạt",
              "description": "Quán gỗ giữa đồi thông yên bình nhìn xuống hồ.",
              "latitude": 11.9154,
              "longitude": 108.4446,
              "priceMin": 50000,
              "priceMax": 80000,
              "openingHours": "08:00 – 18:00",
              "tags": ["yên tĩnh", "view rừng thông"]
            }
            """;

        mockMvc.perform(post("/api/v1/places")
                .contentType(MediaType.APPLICATION_JSON)
                .content(body))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.success", is(true)))
            .andExpect(jsonPath("$.data.slug", is("ca-phe-doi-mot-nguoi")))
            .andExpect(jsonPath("$.data.latitude", closeTo(11.9154, 0.0001)))
            .andExpect(jsonPath("$.data.longitude", closeTo(108.4446, 0.0001)));
    }

    @Test
    void rejectsInvalidCreatePlaceRequest() throws Exception {
        String body = """
            {
              "name": "",
              "latitude": 120.0,
              "longitude": 108.44
            }
            """;

        mockMvc.perform(post("/api/v1/places")
                .contentType(MediaType.APPLICATION_JSON)
                .content(body))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.success", is(false)));
    }

    @Test
    @Transactional
    void addsReviewAndRecalculatesAverageRating() throws Exception {
        String reviewBody = """
            {
              "authorName": "Minh Anh",
              "rating": 3,
              "content": "Đồ uống ngon nhưng cuối tuần hơi đông.",
              "visitedMonth": 12
            }
            """;

        mockMvc.perform(post("/api/v1/places/tiem-ca-phe-tui-mo-to/reviews")
                .contentType(MediaType.APPLICATION_JSON)
                .content(reviewBody))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.success", is(true)))
            .andExpect(jsonPath("$.data.authorName", is("Minh Anh")))
            .andExpect(jsonPath("$.data.rating", is(3)))
            .andExpect(jsonPath("$.data.visitedMonth", is(12)));

        mockMvc.perform(get("/api/v1/places/tiem-ca-phe-tui-mo-to/reviews"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.success", is(true)))
            .andExpect(jsonPath("$.data", hasSize(greaterThanOrEqualTo(2))));

        // Seed review là 5 sao + review mới 3 sao => trung bình = 4.0
        mockMvc.perform(get("/api/v1/places/tiem-ca-phe-tui-mo-to"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data.avgRating", is(4.0)));
    }

    @Test
    void returnsNotFoundWhenAddingReviewToUnknownPlace() throws Exception {
        String reviewBody = """
            {
              "authorName": "Minh Anh",
              "rating": 5,
              "content": "Tuyệt vời!",
              "visitedMonth": 1
            }
            """;

        mockMvc.perform(post("/api/v1/places/khong-ton-tai/reviews")
                .contentType(MediaType.APPLICATION_JSON)
                .content(reviewBody))
            .andExpect(status().isNotFound())
            .andExpect(jsonPath("$.success", is(false)));
    }
}
