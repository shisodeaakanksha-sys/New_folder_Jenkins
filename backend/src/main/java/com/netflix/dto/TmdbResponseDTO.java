package com.netflix.dto;


import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;

import java.util.List;


@Data
public class TmdbResponseDTO {


    private Integer page;


    private List<MovieDTO> results;


    @JsonProperty("total_pages")
    private Integer totalPages;


    @JsonProperty("total_results")
    private Integer totalResults;

}
