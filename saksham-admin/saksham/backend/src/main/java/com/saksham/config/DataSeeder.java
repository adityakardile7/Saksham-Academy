package com.saksham.config;

import com.saksham.model.*;
import com.saksham.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;

@Configuration
@RequiredArgsConstructor
public class DataSeeder {

    @Bean
    CommandLineRunner seedData(
            StudentRepository studentRepo,
            CourseRepository courseRepo,
            AdminUserRepository adminUserRepo,
            PasswordEncoder passwordEncoder
    ) {
        return args -> {
            // ── Default admin login — CHANGE THIS PASSWORD after first login ──
            if (adminUserRepo.count() == 0) {
                adminUserRepo.save(AdminUser.builder()
                        .username("admin")
                        .passwordHash(passwordEncoder.encode("saksham@2025"))
                        .build());
            }

            if (studentRepo.count() == 0) {
                studentRepo.saveAll(List.of(
                    Student.builder().name("Amit Kulkarni").initials("AK").rank("AIR 342").exam("UPSC IAS").year("2023").examType(ExamType.UPSC).topBorder("gold-top").avatarColor("av-a").build(),
                    Student.builder().name("Sneha Mane").initials("SM").rank("AIR 589").exam("UPSC IAS").year("2023").examType(ExamType.UPSC).topBorder("silver-top").avatarColor("av-p").build(),
                    Student.builder().name("Rahul Desai").initials("RD").rank("AIR 741").exam("UPSC IAS").year("2022").examType(ExamType.UPSC).topBorder("bronze-top").avatarColor("av-b").build(),
                    Student.builder().name("Pooja Jadhav").initials("PJ").rank("AIR 812").exam("UPSC IFS").year("2022").examType(ExamType.UPSC).topBorder("").avatarColor("av-g").build(),
                    Student.builder().name("Mayur Thorat").initials("MT").rank("AIR 964").exam("UPSC IAS").year("2024").examType(ExamType.UPSC).topBorder("").avatarColor("av-a").build(),
                    Student.builder().name("Vishal Kale").initials("VK").rank("Rank 12").exam("MPSC Rajyaseva").year("2024").examType(ExamType.MPSC).topBorder("gold-top").avatarColor("av-p").build(),
                    Student.builder().name("Neha Patil").initials("NP").rank("Rank 28").exam("MPSC Rajyaseva").year("2024").examType(ExamType.MPSC).topBorder("silver-top").avatarColor("av-a").build(),
                    Student.builder().name("Sachin Shinde").initials("SS").rank("Rank 45").exam("MPSC PSI").year("2023").examType(ExamType.MPSC).topBorder("bronze-top").avatarColor("av-b").build(),
                    Student.builder().name("Manasi Pawar").initials("MP").rank("Rank 67").exam("MPSC STI").year("2023").examType(ExamType.MPSC).topBorder("").avatarColor("av-g").build(),
                    Student.builder().name("Akash Gaikwad").initials("AG").rank("Rank 91").exam("MPSC ASO").year("2022").examType(ExamType.MPSC).topBorder("").avatarColor("av-p").build(),
                    Student.builder().name("Swati Pawar").initials("SP").rank("Rank 104").exam("MPSC Rajyaseva").year("2022").examType(ExamType.MPSC).topBorder("").avatarColor("av-a").build(),
                    Student.builder().name("Yogesh Salve").initials("YS").rank("SI Selected").exam("MH Police SI").year("2024").examType(ExamType.POLICE).topBorder("gold-top").avatarColor("av-b").build(),
                    Student.builder().name("Kavita More").initials("KM").rank("Constable").exam("MH Police Bharti").year("2024").examType(ExamType.POLICE).topBorder("silver-top").avatarColor("av-g").build(),
                    Student.builder().name("Dinesh Pawar").initials("DP").rank("Constable").exam("MH Police Bharti").year("2023").examType(ExamType.POLICE).topBorder("bronze-top").avatarColor("av-a").build(),
                    Student.builder().name("Rohit Bansode").initials("RB").rank("SI Selected").exam("MH Police SI").year("2023").examType(ExamType.POLICE).topBorder("").avatarColor("av-p").build()
                ));
            }

            if (courseRepo.count() == 0) {
                courseRepo.saveAll(List.of(
                    Course.builder().title("UPSC Civil Services").description("Complete Prelims & Mains GS coverage, CSAT, Essay, and mock interview sessions with expert faculty.").icon("building-bank").examType(ExamType.UPSC).featured(false).tags(List.of("GS I-IV","CSAT","Essay","Interview")).build(),
                    Course.builder().title("MPSC Rajyaseva").description("State PSC prep with Marathi medium support, Maharashtra GK, PSI / STI / ASO coverage.").icon("shield-check").examType(ExamType.MPSC).featured(true).tags(List.of("Prelims + Mains","PSI/STI/ASO","MH GK")).build(),
                    Course.builder().title("Police Bharti").description("Constable & SI written exam prep with Maharashtra law, GK, and physical readiness guidance.").icon("badge").examType(ExamType.POLICE).featured(false).tags(List.of("Constable","Sub-Inspector","MH Law")).build()
                ));
            }
        };
    }
}
