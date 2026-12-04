package com.wipro.capstone.enrollment;

import io.jsonwebtoken.Claims;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import java.nio.charset.StandardCharsets;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class EnrollmentServiceTest {

    @Mock
    private EnrollmentRepository enrollmentRepository;

    @Mock
    private JwtUtil jwtUtil;

    @Mock
    private RestTemplate restTemplate;

    private EnrollmentController controller;

    @BeforeEach
    void setUp() {
        controller = new EnrollmentController(enrollmentRepository, jwtUtil);
        ReflectionTestUtils.setField(controller, "rest", restTemplate);
        ReflectionTestUtils.setField(controller, "courseServiceUrl", "http://localhost:8082/api");
    }

    private Claims mockStudentClaims(Long studentId) {
        Claims claims = mock(Claims.class);
        when(claims.getSubject()).thenReturn(String.valueOf(studentId));
        when(claims.get("role", String.class)).thenReturn("STUDENT");
        return claims;
    }

    @Test
    void enroll_success() {
        String authHeader = "Bearer student-token";
        when(jwtUtil.requireClaims(authHeader)).thenReturn(mockStudentClaims(1L));
        when(restTemplate.getForObject("http://localhost:8082/api/courses/10", Map.class))
                .thenReturn(Map.of("id", 10, "title", "Spring Boot"));
        when(enrollmentRepository.existsByStudentIdAndCourseId(1L, 10L)).thenReturn(false);
        when(enrollmentRepository.save(any(Enrollment.class))).thenAnswer(inv -> {
            Enrollment e = inv.getArgument(0);
            e.setId(100L);
            return e;
        });

        EnrollmentController.EnrollRequest req = new EnrollmentController.EnrollRequest();
        req.studentId = 1L;
        req.courseId = 10L;

        Enrollment result = controller.enroll(authHeader, req);

        assertNotNull(result);
        assertEquals(100L, result.getId());
        assertEquals(1L, result.getStudentId());
        assertEquals(10L, result.getCourseId());
        assertEquals("ACTIVE", result.getStatus());
    }

    @Test
    void enroll_duplicate_throwsException() {
        String authHeader = "Bearer student-token";
        when(jwtUtil.requireClaims(authHeader)).thenReturn(mockStudentClaims(1L));
        when(restTemplate.getForObject("http://localhost:8082/api/courses/10", Map.class))
                .thenReturn(Map.of("id", 10, "title", "Spring Boot"));
        when(enrollmentRepository.existsByStudentIdAndCourseId(1L, 10L)).thenReturn(true);

        EnrollmentController.EnrollRequest req = new EnrollmentController.EnrollRequest();
        req.studentId = 1L;
        req.courseId = 10L;

        ApiException ex = assertThrows(ApiException.class, () -> controller.enroll(authHeader, req));
        assertEquals(HttpStatus.CONFLICT, ex.getStatus());
        assertEquals("You are already enrolled in this course.", ex.getMessage());
    }

    @Test
    void enroll_courseNotFound_throwsException() {
        String authHeader = "Bearer student-token";
        when(jwtUtil.requireClaims(authHeader)).thenReturn(mockStudentClaims(1L));
        when(restTemplate.getForObject(eq("http://localhost:8082/api/courses/999"), eq(Map.class)))
                .thenThrow(HttpClientErrorException.create(
                        HttpStatus.NOT_FOUND, "Not Found", HttpHeaders.EMPTY, new byte[0], StandardCharsets.UTF_8));

        EnrollmentController.EnrollRequest req = new EnrollmentController.EnrollRequest();
        req.studentId = 1L;
        req.courseId = 999L;

        ApiException ex = assertThrows(ApiException.class, () -> controller.enroll(authHeader, req));
        assertEquals(HttpStatus.NOT_FOUND, ex.getStatus());
        assertEquals("Course not found.", ex.getMessage());
    }
}
