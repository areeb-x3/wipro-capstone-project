package com.wipro.capstone.course;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Long> {
    List<Course> findByTitleContainingIgnoreCaseOrCategoryContainingIgnoreCaseOrTrainerContainingIgnoreCase(
        String title, String category, String trainer);
}
