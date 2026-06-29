package com.saksham.repository;

import com.saksham.model.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByExamType(ExamType examType);
}
