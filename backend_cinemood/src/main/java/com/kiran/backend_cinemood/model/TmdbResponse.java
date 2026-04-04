package com.kiran.backend_cinemood.model;

import lombok.Data;
import java.util.List;

@Data
public class TmdbResponse {
    private List<TmdbMovie> results;
}
