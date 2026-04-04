package com.kiran.backend_cinemood.model;

import lombok.Builder;
import lombok.Data;
import java.util.List;

@Data
@Builder
public class RecommendationResponse {
    private boolean success;
    private String mood;
    private Double confidence;
    private int count;
    private List<MovieDTO> recommendations;
}
