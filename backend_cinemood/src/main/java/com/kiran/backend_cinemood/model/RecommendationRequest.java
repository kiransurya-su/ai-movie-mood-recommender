package com.kiran.backend_cinemood.model;

import lombok.Data;

@Data
public class RecommendationRequest {
    private String mood;
    private String text;
}
