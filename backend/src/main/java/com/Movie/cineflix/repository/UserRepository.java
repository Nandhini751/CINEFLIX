

package com.Movie.cineflix.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Movie.cineflix.entity.AppUser;

public interface UserRepository extends JpaRepository<AppUser, Long> {

    Optional<AppUser> findByEmail(String email);

    boolean existsByEmail(String email);
}
