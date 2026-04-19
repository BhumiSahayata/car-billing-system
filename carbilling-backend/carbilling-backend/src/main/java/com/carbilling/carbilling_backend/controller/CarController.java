package com.carbilling.carbilling_backend.controller;


import com.carbilling.carbilling_backend.model.Car;
import com.carbilling.carbilling_backend.repository.CarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cars")
public class CarController {

    @Autowired
    private CarRepository carRepository;

    @GetMapping
    public List<Car> getAllCars() {
        return carRepository.findAll();
    }

    // Add a new car
    @PostMapping
    public Car addCar(@RequestBody Car car) {
        return carRepository.save(car);
    }
}
