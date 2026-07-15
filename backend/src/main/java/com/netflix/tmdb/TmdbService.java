package com.netflix.tmdb;


import com.netflix.dto.TmdbResponseDTO;

import lombok.RequiredArgsConstructor;

import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.RequestEntity;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.net.URI;
import java.util.Map;


@Service
@RequiredArgsConstructor
public class TmdbService {


    private final TmdbConfig tmdbConfig;


    private final RestTemplate restTemplate = new RestTemplate();



    public TmdbResponseDTO getPopularMovies() {


        HttpHeaders headers = new HttpHeaders();


        headers.setBearerAuth(
                tmdbConfig.getBearerToken()
        );


        RequestEntity<Void> request =
                new RequestEntity<>(
                        headers,
                        HttpMethod.GET,
                        URI.create(
                                tmdbConfig.getBaseUrl()
                                + "/movie/popular"
                        )
                );



        ResponseEntity<TmdbResponseDTO> response =
                restTemplate.exchange(
                        request,
                        TmdbResponseDTO.class
                );


        return response.getBody();

    }



    public Map<String,Object> getMovieDetails(Long movieId){


        HttpHeaders headers = new HttpHeaders();


        headers.setBearerAuth(
                tmdbConfig.getBearerToken()
        );



        RequestEntity<Void> request =
                new RequestEntity<>(
                        headers,
                        HttpMethod.GET,
                        URI.create(
                                tmdbConfig.getBaseUrl()
                                + "/movie/"
                                + movieId
                        )
                );



        ResponseEntity<Map<String,Object>> response =
                restTemplate.exchange(
                        request,
                        new ParameterizedTypeReference<>() {}
                );



        return response.getBody();

    }

}
