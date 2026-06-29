package com.saksham.controller;

import com.saksham.dto.ApiResponse;
import com.saksham.model.Student;
import com.saksham.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/students")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService studentService;

    // GET /api/students          → all students
    // GET /api/students?exam=UPSC → filtered by exam type
    @GetMapping
    public ResponseEntity<ApiResponse<List<Student>>> getStudents(
            @RequestParam(required = false) String exam) {
        List<Student> students = (exam != null && !exam.equalsIgnoreCase("ALL"))
                ? studentService.getByExamType(exam)
                : studentService.getAll();
        return ResponseEntity.ok(ApiResponse.ok(students));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Student>> addStudent(@RequestBody Student student) {
        return ResponseEntity.ok(ApiResponse.ok("Student added", studentService.save(student)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteStudent(@PathVariable Long id) {
        studentService.delete(id);
        return ResponseEntity.ok(ApiResponse.ok("Deleted", null));
    }
}
