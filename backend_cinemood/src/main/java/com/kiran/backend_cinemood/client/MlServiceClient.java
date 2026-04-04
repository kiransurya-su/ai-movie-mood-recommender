package com.kiran.backend_cinemood.client;

import lombok.Data;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.Map;

@FeignClient(name = "ml-service-client", url = "${ml.service.url}")
public interface MlServiceClient {

    @PostMapping("/predict")
    PredictionResponse predict(@RequestBody Map<String, String> payload);

    @Data
    class PredictionResponse {
        private String emotion;
        private Double confidence;
    }
}
