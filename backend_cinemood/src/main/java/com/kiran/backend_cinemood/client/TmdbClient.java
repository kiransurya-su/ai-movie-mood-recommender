package com.kiran.backend_cinemood.client;

import com.kiran.backend_cinemood.model.TmdbResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

@FeignClient(name = "tmdb-client", url = "${tmdb.api.base-url}")
public interface TmdbClient {

    @GetMapping("/discover/movie")
    TmdbResponse discoverMovies(
        @RequestParam("api_key") String apiKey,
        @RequestParam("with_genres") String genres,
        @RequestParam("vote_average.gte") double minRating,
        @RequestParam("vote_count.gte") int minVotes,
        @RequestParam("sort_by") String sortBy,
        @RequestParam("include_adult") boolean includeAdult,
        @RequestParam("page") int page
    );
}
