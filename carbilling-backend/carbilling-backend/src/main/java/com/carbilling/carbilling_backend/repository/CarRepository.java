package com.carbilling.carbilling_backend.repository;

import com.carbilling.carbilling_backend.model.Car;
import org.springframework.data.jpa.repository.JpaRepository;


public interface CarRepository extends JpaRepository<Car, Long> {
}
