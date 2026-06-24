package com.musicrecommender.config;

import com.fasterxml.jackson.datatype.hibernate6.Hibernate6Module;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class AppConfig {

    @Bean
    public Hibernate6Module hibernate6Module() {
        // Permite que Jackson serialice entidades con relaciones LAZY sin
        // tronar al toparse con un proxy de Hibernate (HibernateProxy /
        // ByteBuddyInterceptor). Las relaciones no inicializadas se omiten
        // en el JSON en vez de lanzar una excepción.
        return new Hibernate6Module();
    }

    @Bean
    public OpenAPI openAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Music Recommender API")
                        .description("API REST para el sistema de recomendación musical")
                        .version("1.0.0"));
    }

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**")
                        .allowedOrigins("*")
                        .allowedMethods("GET", "POST", "PUT", "DELETE");
            }
        };
    }
}