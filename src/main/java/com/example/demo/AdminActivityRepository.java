package com.example.demo;

import org.springframework.data.jpa.repository.JpaRepository;

public interface AdminActivityRepository extends JpaRepository<AdminActivity, Long> {
    // Additional queries if needed
}
