package com.kiran.backend_cinemood.controller;

import com.kiran.backend_cinemood.model.RecommendationRequest;
import com.kiran.backend_cinemood.model.RecommendationResponse;
import com.kiran.backend_cinemood.service.RecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/recommend")
@RequiredArgsConstructor
@CrossOrigin(origins = "*") // Maintain compatibility with various frontend ports
public class RecommendationController {

    private final RecommendationService recommendationService;

    @PostMapping
    public ResponseEntity<RecommendationResponse> getRecommendations(@RequestBody RecommendationRequest request) {
        try {
            RecommendationResponse response = recommendationService.getRecommendations(request);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(RecommendationResponse.builder()
                    .success(false)
                    .mood(request.getMood())
                    .build());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(RecommendationResponse.builder()
                    .success(false)
                    .mood(request.getMood())
                    .build());
        }
    }
}
