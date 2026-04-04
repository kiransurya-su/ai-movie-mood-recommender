package com.kiran.backend_cinemood.service;

import com.kiran.backend_cinemood.client.MlServiceClient;
import com.kiran.backend_cinemood.client.TmdbClient;
import com.kiran.backend_cinemood.model.*;
import com.kiran.backend_cinemood.model.TmdbMovie;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class RecommendationService {

    private final TmdbClient tmdbClient;
    private final MlServiceClient mlServiceClient;
    private final MoodService moodService;
    private final ExplanationService explanationService;

    @Value("${tmdb.api.key}")
    private String apiKey;

    private static final int MIN_RATING = 6;
    private static final int MIN_VOTES = 100;
    private static final int MAX_RESULTS = 5;

    public RecommendationResponse getRecommendations(RecommendationRequest request) {
        String detectedMood = request.getMood();
        Double confidence = null;

        // 🔥 If no mood but text exists → Call ML Service
        if ((detectedMood == null || detectedMood.isEmpty()) && request.getText() != null) {
            try {
                log.info("Calling ML Service for text: {}", request.getText());
                MlServiceClient.PredictionResponse mlResponse = mlServiceClient.predict(Map.of("text", request.getText()));
                detectedMood = mlResponse.getEmotion();
                confidence = mlResponse.getConfidence();
                log.info("ML Service detected mood: {} with confidence: {}", detectedMood, confidence);
            } catch (Exception e) {
                log.warn("ML service unavailable, falling back to 'joy'. Error: {}", e.getMessage());
                detectedMood = "joy"; // Fallback to a safe default
                confidence = 0.0;
            }
        }

        if (detectedMood == null) {
            throw new IllegalArgumentException("Provide either mood or text");
        }

        List<String> validMoods = moodService.getValidMoods();
        if (!validMoods.contains(detectedMood.toLowerCase())) {
            throw new IllegalArgumentException("Unsupported mood. Valid moods: " + String.join(", ", validMoods));
        }

        List<Integer> genreIds = moodService.getGenresFromMood(detectedMood);
        String genreString = genreIds.stream().map(Object::toString).collect(Collectors.joining(","));

        // Fetch movies from TMDB
        TmdbResponse tmdbResponse;
        try {
            tmdbResponse = tmdbClient.discoverMovies(
                    apiKey,
                    genreString,
                    MIN_RATING,
                    MIN_VOTES,
                    "vote_average.desc",
                    false,
                    new Random().nextInt(3) + 1
            );
        } catch (Exception e) {
            log.error("Failed to fetch movies from TMDB: {}", e.getMessage());
            throw new RuntimeException("Movie database service unavailable");
        }

        if (tmdbResponse == null || tmdbResponse.getResults() == null) {
            log.warn("TMDB returned empty response for genres: {}", genreString);
            return RecommendationResponse.builder()
                    .success(true)
                    .mood(detectedMood)
                    .confidence(confidence)
                    .count(0)
                    .recommendations(Collections.emptyList())
                    .build();
        }

        log.info("TMDB returned {} movies for mood {}", tmdbResponse.getResults().size(), detectedMood);

        List<TmdbMovie> recommendations = tmdbResponse.getResults().stream()
                .filter(m -> m.getVoteAverage() >= MIN_RATING && m.getVoteCount() >= MIN_VOTES && m.getPosterPath() != null)
                .collect(Collectors.toList());

        Collections.shuffle(recommendations);
        
        List<MovieDTO> finalRecommendations = recommendations.stream()
                .limit(MAX_RESULTS)
                .map(m -> MovieDTO.builder()
                        .id(m.getId())
                        .title(m.getTitle())
                        .overview(m.getOverview())
                        .poster("https://image.tmdb.org/t/p/w500" + m.getPosterPath())
                        .rating(m.getVoteAverage())
                        .year(m.getReleaseDate() != null ? m.getReleaseDate().split("-")[0] : null)
                        .explanation(explanationService.generateExplanation(m.getTitle(), m.getGenreIds(), m.getVoteAverage()))
                        .build())
                .collect(Collectors.toList());

        return RecommendationResponse.builder()
                .success(true)
                .mood(detectedMood)
                .confidence(confidence)
                .count(finalRecommendations.size())
                .recommendations(finalRecommendations)
                .build();
    }
}
