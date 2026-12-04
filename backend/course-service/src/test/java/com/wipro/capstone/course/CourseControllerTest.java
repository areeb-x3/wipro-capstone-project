package com.wipro.capstone.course;

import com.fasterxml.jackson.databind.ObjectMapper;
import io.jsonwebtoken.Claims;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(CourseController.class)
class CourseControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private CourseRepository courseRepository;

    @MockBean
    private JwtUtil jwtUtil;

    @Test
    void createCourse_asAdmin_returns201() throws Exception {
        Course input = new Course();
        input.setTitle("Spring Boot Microservices");
        input.setCategory("Backend");
        input.setDescription("Build production-ready microservices with Spring Boot and MySQL.");
        input.setDuration("6 Weeks");
        input.setTrainer("Rajesh Sharma");
        input.setFee(4999.0);

        Course saved = new Course();
        saved.setId(10L);
        saved.setTitle(input.getTitle());
        saved.setCategory(input.getCategory());
        saved.setDescription(input.getDescription());
        saved.setDuration(input.getDuration());
        saved.setTrainer(input.getTrainer());
        saved.setFee(input.getFee());

        when(jwtUtil.requireAdmin("Bearer admin-token")).thenReturn(mock(Claims.class));
        when(courseRepository.save(any(Course.class))).thenReturn(saved);

        mockMvc.perform(post("/api/courses")
                        .header("Authorization", "Bearer admin-token")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(input)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(10))
                .andExpect(jsonPath("$.title").value("Spring Boot Microservices"));
    }

    @Test
    void getAllCourses_returnsList() throws Exception {
        Course c1 = new Course();
        c1.setId(1L);
        c1.setTitle("Java Full Stack");
        c1.setCategory("Backend");
        c1.setFee(4999.0);

        Course c2 = new Course();
        c2.setId(2L);
        c2.setTitle("React.js Essentials");
        c2.setCategory("Frontend");
        c2.setFee(3999.0);

        when(courseRepository.findAll()).thenReturn(List.of(c1, c2));

        mockMvc.perform(get("/api/courses"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].title").value("Java Full Stack"))
                .andExpect(jsonPath("$[1].title").value("React.js Essentials"));
    }

    @Test
    void getCourseById_notFound_returns404() throws Exception {
        when(courseRepository.findById(99L)).thenReturn(Optional.empty());

        mockMvc.perform(get("/api/courses/99"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("Course not found."));
    }
}
