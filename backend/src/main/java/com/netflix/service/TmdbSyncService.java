package com.netflix.service;


import com.netflix.dto.MovieDTO;
import com.netflix.dto.TmdbResponseDTO;
import com.netflix.entity.Movie;
import com.netflix.repository.MovieRepository;
import com.netflix.tmdb.TmdbService;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;


@Service
@RequiredArgsConstructor
public class TmdbSyncService {


    private final TmdbService tmdbService;

    private final MovieRepository movieRepository;



    public int syncMovies() {

    TmdbResponseDTO response = tmdbService.getPopularMovies();

    int count = 0;

    for (MovieDTO dto : response.getResults()) {

        if (movieRepository.findByTmdbId(dto.getId()).isPresent()) {
            continue;
        }

        movieRepository.save(convertToEntity(dto));
        count++;
    }

    return count;
}


    private Movie convertToEntity(MovieDTO dto) {


        Movie movie = new Movie();


        movie.setTmdbId(dto.getId());

        movie.setTitle(dto.getTitle());

        movie.setOverview(dto.getOverview());

        movie.setPosterPath(dto.getPosterPath());

        movie.setBackdropPath(dto.getBackdropPath());


        if(dto.getReleaseDate()!=null 
                && !dto.getReleaseDate().isEmpty()) {

            movie.setReleaseDate(
                    LocalDate.parse(dto.getReleaseDate())
            );

        }


        movie.setRating(dto.getRating());

	Map<String,Object> details =
                tmdbService.getMovieDetails(dto.getId());



        if(details != null){


            movie.setLanguage(
                    (String) details.get("original_language")
            );



            movie.setRuntime(
                    (Integer) details.get("runtime")
            );



            List<Map<String,Object>> genres =
                    (List<Map<String,Object>>)
                            details.get("genres");



            if(genres != null){


                String genreNames =
                        genres.stream()
                                .map(g -> (String) g.get("name"))
                                .collect(Collectors.joining(","));


                movie.setGenre(genreNames);

            }

        }



        return movie;

    }

}
