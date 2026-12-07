package com.systemdisturber.portfolio;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.not;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.forwardedUrl;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.UUID;

import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureMockMvc
@ActiveProfiles("test")
class PortfolioApplicationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void servesPortfolioAtRoot() throws Exception {
        mockMvc.perform(get("/"))
                .andExpect(status().isOk())
                .andExpect(forwardedUrl("index.html"));
    }

    @Test
    void reportsHealth() throws Exception {
        mockMvc.perform(get("/api/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"));
    }

    @Test
    void countsEachBrowserSessionOnlyOnce() throws Exception {
        long initialCount = countVisits();
        String visitorId = UUID.randomUUID().toString();
        String request = """
                {"visitorId":"%s"}
                """.formatted(visitorId);

        mockMvc.perform(post("/api/views")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(request))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.count").value(initialCount + 1));
        mockMvc.perform(post("/api/views")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(request))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.count").value(initialCount + 1));
    }

    @Test
    void testimonialsArePrivateUntilApproved() throws Exception {
        String message = "A thoughtful portfolio " + UUID.randomUUID();
        String request = """
                {"name":"Site visitor","message":"%s"}
                """.formatted(message);

        mockMvc.perform(post("/api/testimonials")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(request))
                .andExpect(status().isAccepted());
        mockMvc.perform(get("/api/testimonials"))
                .andExpect(status().isOk())
                .andExpect(content().string(not(containsString(message))));

        mockMvc.perform(get("/api/admin/testimonials"))
                .andExpect(status().isUnauthorized());
        MvcResult pendingResponse = mockMvc.perform(get("/api/admin/testimonials")
                        .header("Authorization", "Bearer test-admin-token"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].message").value(message))
                .andReturn();
        long testimonialId = ((Number) JsonPath.read(
                pendingResponse.getResponse().getContentAsString(),
                "$[0].id")).longValue();

        mockMvc.perform(patch("/api/admin/testimonials/{id}/approve", testimonialId)
                        .header("Authorization", "Bearer test-admin-token"))
                .andExpect(status().isNoContent());
        mockMvc.perform(get("/api/testimonials"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString(message)));
        mockMvc.perform(delete("/api/admin/testimonials/{id}", testimonialId)
                        .header("Authorization", "Bearer test-admin-token"))
                .andExpect(status().isNoContent());
        mockMvc.perform(get("/api/testimonials"))
                .andExpect(status().isOk())
                .andExpect(content().string(not(containsString(message))));
    }

    @Test
    void rejectsBlankTestimonialFields() throws Exception {
        mockMvc.perform(post("/api/testimonials")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"   ","message":"A note"}
                                """))
                .andExpect(status().isBadRequest());
    }

    private long countVisits() throws Exception {
        return ((Number) JsonPath.read(
                mockMvc.perform(get("/api/views"))
                        .andExpect(status().isOk())
                        .andReturn()
                        .getResponse()
                        .getContentAsString(),
                "$.count")).longValue();
    }
}