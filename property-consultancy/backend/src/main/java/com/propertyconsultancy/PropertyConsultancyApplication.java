package com.propertyconsultancy;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class PropertyConsultancyApplication {
    public static void main(String[] args) {
        SpringApplication.run(PropertyConsultancyApplication.class, args);
    }
}
