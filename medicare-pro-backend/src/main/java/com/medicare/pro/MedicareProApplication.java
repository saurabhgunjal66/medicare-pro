package com.medicare.pro;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class MedicareProApplication {

    public static void main(String[] args) {
        SpringApplication.run(MedicareProApplication.class, args);
        System.out.println("✅  MediCare Pro Backend started on http://localhost:8080");
    }
}
