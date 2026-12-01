package com.wipro.capstone.enrollment;

import io.jsonwebtoken.Claims;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {
    private final EnrollmentRepository repo;
    private final JwtUtil jwt;
    private final RestTemplate rest = new RestTemplate();
    @Value("${app.course-service-url:http://localhost:8082/api}")
    private String courseServiceUrl;

    public EnrollmentController(EnrollmentRepository repo, JwtUtil jwt) { this.repo = repo; this.jwt = jwt; }

    public static class EnrollRequest { public Long studentId; public Long courseId; }

    /** Students may only act for themselves; admins for anyone. */
    private void checkOwner(Claims c, Long studentId) {
        boolean admin = "ADMIN".equals(c.get("role", String.class));
        if (!admin && !String.valueOf(studentId).equals(c.getSubject()))
            throw new ApiException(HttpStatus.FORBIDDEN, "You can only access your own enrollments.");
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Enrollment enroll(@RequestHeader(value = "Authorization", required = false) String auth,
                             @RequestBody EnrollRequest req) {
        Claims c = jwt.requireClaims(auth);
        if (req.courseId == null) throw new ApiException(HttpStatus.BAD_REQUEST, "courseId is required");
        Long studentId = req.studentId != null ? req.studentId : Long.valueOf(c.getSubject());
        checkOwner(c, studentId);
        try {
            rest.getForObject(courseServiceUrl + "/courses/" + req.courseId, Map.class);
        } catch (org.springframework.web.client.HttpClientErrorException.NotFound e) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Course not found.");
        } catch (Exception e) {
            throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE, "Course service unavailable.");
        }
        if (repo.existsByStudentIdAndCourseId(studentId, req.courseId))
            throw new ApiException(HttpStatus.CONFLICT, "You are already enrolled in this course.");
        Enrollment e = new Enrollment();
        e.setStudentId(studentId);
        e.setCourseId(req.courseId);
        e.setEnrollmentDate(LocalDate.now());
        e.setStatus("ACTIVE");
        return repo.save(e);
    }

    @GetMapping("/student/{studentId}")
    public List<Enrollment> byStudent(@RequestHeader(value = "Authorization", required = false) String auth,
                                      @PathVariable Long studentId) {
        checkOwner(jwt.requireClaims(auth), studentId);
        return repo.findByStudentId(studentId);
    }

    @GetMapping("/check")
    public Map<String, Boolean> check(@RequestHeader(value = "Authorization", required = false) String auth,
                                      @RequestParam Long studentId, @RequestParam Long courseId) {
        checkOwner(jwt.requireClaims(auth), studentId);
        return Map.of("enrolled", repo.existsByStudentIdAndCourseId(studentId, courseId));
    }
}
