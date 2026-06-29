package com.saksham.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

@Entity
@Table(name = "students")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false)
    private String name;

    @NotBlank
    @Column(nullable = false)
    private String initials;

    @NotBlank
    @Column(name = "student_rank",nullable = false)
    private String rank;

    @NotBlank
    @Column(nullable = false)
    private String exam;

    @NotBlank
    @Column(nullable = false)
    private String year;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ExamType examType;

    @Column(nullable = false)
    private String topBorder;

    @Column(nullable = false)
    private String avatarColor;
}
