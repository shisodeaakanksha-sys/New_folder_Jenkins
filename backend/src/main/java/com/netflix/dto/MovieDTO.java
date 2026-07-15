package com.netflix.dto;


import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class MovieDTO {


    private Long id;


    private String title;


    private String overview;


    @JsonProperty("poster_path")
    private String posterPath;


    @JsonProperty("backdrop_path")
    private String backdropPath;


    @JsonProperty("release_date")
    private String releaseDate;


    @JsonProperty("vote_average")
    private Double rating;

}
