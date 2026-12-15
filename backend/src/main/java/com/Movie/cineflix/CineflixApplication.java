package com.Movie.cineflix;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class CineflixApplication {

	public static void main(String[] args) {
		SpringApplication.run(CineflixApplication.class, args);
	}

}
