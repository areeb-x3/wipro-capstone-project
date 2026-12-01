package com.wipro.capstone.course;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import javax.validation.Valid;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    private final CourseRepository repo;
    private final JwtUtil jwt;

    public CourseController(CourseRepository repo, JwtUtil jwt) { this.repo = repo; this.jwt = jwt; }

    /** GET /api/courses  or  /api/courses?search=java */
    @GetMapping
    public List<Course> all(@RequestParam(required = false) String search) {
        if (search == null || search.isBlank()) return repo.findAll();
        return find(search);
    }

    @GetMapping("/search")
    public List<Course> search(@RequestParam(name = "keyword", required = false) String keyword,
                               @RequestParam(name = "q", required = false) String q) {
        return find(keyword != null ? keyword : (q != null ? q : ""));
    }

    private List<Course> find(String s) {
        s = s.trim();
        return repo.findByTitleContainingIgnoreCaseOrCategoryContainingIgnoreCaseOrTrainerContainingIgnoreCase(s, s, s);
    }

    @GetMapping("/{id}")
    public Course one(@PathVariable Long id) {
        return repo.findById(id).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Course not found."));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Course create(@RequestHeader(value = "Authorization", required = false) String auth,
                         @Valid @RequestBody Course c) {
        jwt.requireAdmin(auth);
        c.setId(null);
        return repo.save(c);
    }

    @PutMapping("/{id}")
    public Course update(@RequestHeader(value = "Authorization", required = false) String auth,
                         @PathVariable Long id, @Valid @RequestBody Course in) {
        jwt.requireAdmin(auth);
        Course c = one(id);
        c.setTitle(in.getTitle()); c.setCategory(in.getCategory()); c.setDescription(in.getDescription());
        c.setDuration(in.getDuration()); c.setTrainer(in.getTrainer()); c.setFee(in.getFee());
        return repo.save(c);
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@RequestHeader(value = "Authorization", required = false) String auth,
                                      @PathVariable Long id) {
        jwt.requireAdmin(auth);
        if (!repo.existsById(id)) throw new ApiException(HttpStatus.NOT_FOUND, "Course not found.");
        repo.deleteById(id);
        return Map.of("success", true);
    }
}
