package com.netflix.tmdb;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Getter
@Setter
@Component
@ConfigurationProperties(prefix = "tmdb")
public class TmdbConfig {

    private String baseUrl;

    private String bearerToken;

}
