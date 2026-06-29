package com.saksham.controller;

import com.saksham.dto.ApiResponse;
import com.saksham.model.Course;
import com.saksham.service.CourseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
public class CourseController {

    private final CourseService courseService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Course>>> getCourses() {
        return ResponseEntity.ok(ApiResponse.ok(courseService.getAll()));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Course>> addCourse(@RequestBody Course course) {
        return ResponseEntity.ok(ApiResponse.ok("Course added", courseService.save(course)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteCourse(@PathVariable Long id) {
        courseService.delete(id);
        return ResponseEntity.ok(ApiResponse.ok("Deleted", null));
    }
}
