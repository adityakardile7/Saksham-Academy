package com.saksham.service;

import com.saksham.dto.EnquiryRequest;
import com.saksham.model.Enquiry;
import com.saksham.repository.EnquiryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EnquiryService {

    private final EnquiryRepository enquiryRepository;

    public Enquiry submit(EnquiryRequest req) {
        Enquiry enquiry = Enquiry.builder()
                .fullName(req.getFullName())
                .mobile(req.getMobile())
                .targetExam(req.getTargetExam())
                .city(req.getCity())
                .build();
        return enquiryRepository.save(enquiry);
    }
}
