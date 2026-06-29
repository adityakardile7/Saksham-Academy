package com.saksham.controller;

import com.saksham.dto.*;
import com.saksham.model.Enquiry;
import com.saksham.service.EnquiryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/enquiries")
@RequiredArgsConstructor
public class EnquiryController {

    private final EnquiryService enquiryService;

    @PostMapping
    public ResponseEntity<ApiResponse<Enquiry>> submit(@Valid @RequestBody EnquiryRequest req) {
        Enquiry saved = enquiryService.submit(req);
        return ResponseEntity.ok(ApiResponse.ok("Enquiry submitted successfully!", saved));
    }
}
