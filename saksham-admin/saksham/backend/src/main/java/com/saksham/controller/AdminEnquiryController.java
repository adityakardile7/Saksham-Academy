package com.saksham.controller;

import com.saksham.dto.ApiResponse;
import com.saksham.model.Enquiry;
import com.saksham.repository.EnquiryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/enquiries")
@RequiredArgsConstructor
public class AdminEnquiryController {

    private final EnquiryRepository enquiryRepository;

    // GET all enquiries, newest first — requires a valid JWT (enforced by SecurityConfig)
    @GetMapping
    public ResponseEntity<ApiResponse<List<Enquiry>>> getAll() {
        List<Enquiry> enquiries = enquiryRepository.findAllByOrderByCreatedAtDesc();
        return ResponseEntity.ok(ApiResponse.ok(enquiries));
    }

    @PatchMapping("/{id}/contacted")
    public ResponseEntity<ApiResponse<Enquiry>> markContacted(@PathVariable Long id) {
        Enquiry enquiry = enquiryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Enquiry not found"));
        enquiry.setContacted(true);
        enquiryRepository.save(enquiry);
        return ResponseEntity.ok(ApiResponse.ok("Marked as contacted", enquiry));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        enquiryRepository.deleteById(id);
        return ResponseEntity.ok(ApiResponse.ok("Deleted", null));
    }
}
