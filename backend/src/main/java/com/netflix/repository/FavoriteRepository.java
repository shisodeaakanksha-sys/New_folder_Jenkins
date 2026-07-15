package com.netflix.repository;

import com.netflix.entity.Favorite;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FavoriteRepository extends JpaRepository<Favorite, Long> {

    List<Favorite> findByUser_Id(Long userId);

    boolean existsByUser_IdAndMovie_Id(Long userId, Long movieId);

    void deleteByUser_IdAndMovie_Id(Long userId, Long movieId);
}
