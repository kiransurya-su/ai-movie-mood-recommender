package com.kiran.backend_cinemood.model;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class MovieDTO {
    private int id;
    private String title;
    private String overview;
    private String poster;
    private Double rating;
    private String year;
    private String explanation;
}
