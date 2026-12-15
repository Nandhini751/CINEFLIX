
package com.Movie.cineflix.service;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.Movie.cineflix.entity.AppUser;
import com.Movie.cineflix.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public AppUser registerUser(AppUser user) {
    	user.setRole("USER");

        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        user.setPassword(
                passwordEncoder.encode(user.getPassword())
        );

        return userRepository.save(user);
    }
    public AppUser loginUser(String email, String password) {

        AppUser user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Email not registered"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Incorrect password");
        }

        return user;
    }
    public AppUser updateProfile(Long id, String name, String email) {

        AppUser user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (name == null || name.trim().isEmpty()
                || email == null || email.trim().isEmpty()) {
            throw new RuntimeException("Name and email are required");
        }

        String updatedEmail = email.trim();

        userRepository.findByEmail(updatedEmail).ifPresent(existingUser -> {
            if (!existingUser.getId().equals(id)) {
                throw new RuntimeException("Email already registered");
            }
        });

        user.setName(name.trim());
        user.setEmail(updatedEmail);

        return userRepository.save(user);
    }
}
