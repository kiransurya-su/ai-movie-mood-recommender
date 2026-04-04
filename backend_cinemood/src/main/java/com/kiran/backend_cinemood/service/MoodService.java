package com.kiran.backend_cinemood.service;

import org.springframework.stereotype.Service;
import java.util.*;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@Service
public class MoodService {

    private final Map<String, MoodConfig> moodMap = new HashMap<>();

    public MoodService() {
        moodMap.put("happy", new MoodConfig(List.of(35), List.of(10749)));
        moodMap.put("lonely", new MoodConfig(List.of(18, 10749), List.of(9648)));
        moodMap.put("motivated", new MoodConfig(List.of(28, 12), List.of(36)));
        moodMap.put("nostalgic", new MoodConfig(List.of(10751), List.of(18)));
        moodMap.put("action", new MoodConfig(List.of(28), List.of(12)));
        moodMap.put("joy", new MoodConfig(List.of(35, 10751), List.of()));
        moodMap.put("sadness", new MoodConfig(List.of(18), List.of()));
        moodMap.put("fear", new MoodConfig(List.of(27, 53), List.of()));
        moodMap.put("anger", new MoodConfig(List.of(28, 80), List.of()));
        moodMap.put("surprise", new MoodConfig(List.of(9648, 878), List.of()));
        moodMap.put("disgust", new MoodConfig(List.of(27), List.of()));
        moodMap.put("love", new MoodConfig(List.of(10749), List.of(18)));
    }

    public List<Integer> getGenresFromMood(String mood) {
        MoodConfig config = moodMap.get(mood.toLowerCase());
        if (config == null) return null;

        return Stream.concat(config.primary().stream(), config.secondary().stream())
                .collect(Collectors.toList());
    }

    public List<String> getValidMoods() {
        return new ArrayList<>(moodMap.keySet());
    }

    private record MoodConfig(List<Integer> primary, List<Integer> secondary) {}
}
