package com.kiran.backend_cinemood.service;

import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class ExplanationService {

    private final Map<Integer, String> genreEmotionMap = Map.ofEntries(
            Map.entry(35, "joy"),
            Map.entry(10749, "love"),
            Map.entry(18, "sadness"),
            Map.entry(28, "anger"),
            Map.entry(12, "motivated"),
            Map.entry(36, "motivated"),
            Map.entry(10751, "nostalgic"),
            Map.entry(27, "fear"),
            Map.entry(53, "fear"),
            Map.entry(80, "anger"),
            Map.entry(9648, "lonely"),
            Map.entry(878, "surprise")
    );

    private final Map<String, List<String>> emotionDescriptions = Map.of(
            "joy", List.of("uplifting emotional arcs", "joyful character moments"),
            "love", List.of("heartfelt romantic storytelling", "emotional connection and intimacy"),
            "sadness", List.of("deep emotional introspection", "melancholic storytelling depth"),
            "lonely", List.of("quiet emotional solitude", "subtle themes of isolation", "introspective character study"),
            "fear", List.of("suspense-driven tension", "psychological intensity"),
            "anger", List.of("raw emotional conflict", "high-impact dramatic intensity"),
            "motivated", List.of("powerful ambition and drive", "inspiring determination"),
            "nostalgic", List.of("timeless emotional warmth", "classic storytelling depth"),
            "surprise", List.of("unexpected narrative twists", "mind-bending storytelling layers")
    );

    public String generateExplanation(String title, List<Integer> genreIds, Double rating) {
        String emotion = detectEmotionFromGenres(genreIds);
        List<String> themes = emotionDescriptions.getOrDefault(emotion, List.of("meaningful emotional storytelling"));
        String randomTheme = themes.get(new Random().nextInt(themes.size()));

        String intensity;
        if (rating >= 8) {
            intensity = "exceptional";
        } else if (rating >= 7) {
            intensity = "strong";
        } else {
            intensity = "notable";
        }

        String article = "aeiou".indexOf(Character.toLowerCase(intensity.charAt(0))) != -1 ? "an" : "a";

        return String.format("%s delivers %s %s emotional experience shaped by its %s.", title, article, intensity, randomTheme);
    }

    private String detectEmotionFromGenres(List<Integer> genreIds) {
        if (genreIds == null || genreIds.isEmpty()) return "joy";

        Map<String, Integer> scores = new HashMap<>();
        for (Integer id : genreIds) {
            String emotion = genreEmotionMap.get(id);
            if (emotion != null) {
                scores.put(emotion, scores.getOrDefault(emotion, 0) + 1);
            }
        }

        if (scores.isEmpty()) return "joy";

        return scores.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .map(Map.Entry::getKey)
                .orElse("joy");
    }
}
