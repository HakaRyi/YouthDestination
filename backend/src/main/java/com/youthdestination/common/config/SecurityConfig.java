package com.youthdestination.common.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http
            // shortcut: ignore CSRF & permit POST places/reviews until Batch 2-3 auth lands, then enforce csrf.spa() + authenticated
            .csrf(csrf -> csrf.ignoringRequestMatchers("/api/v1/health", "/api/v1/places/**"))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/v1/health", "/actuator/health", "/actuator/info").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/v1/places/**").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/v1/places", "/api/v1/places/*/reviews").permitAll()
                .anyRequest().authenticated()
            )
            .build();
    }
}
