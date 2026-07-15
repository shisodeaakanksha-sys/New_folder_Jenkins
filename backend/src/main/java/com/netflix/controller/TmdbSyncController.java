package com.netflix.controller;


import com.netflix.service.TmdbSyncService;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/v1/tmdb")
@RequiredArgsConstructor
public class TmdbSyncController {


    private final TmdbSyncService tmdbSyncService;



    @PostMapping("/sync")
    public String syncMovies() {


        int count = tmdbSyncService.syncMovies();


        return count + " movies synced successfully";

    }

}
