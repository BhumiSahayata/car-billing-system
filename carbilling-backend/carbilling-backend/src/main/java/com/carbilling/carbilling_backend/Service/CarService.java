package com.carbilling.carbilling_backend.Service;

import com.carbilling.carbilling_backend.model.Car;
import com.carbilling.carbilling_backend.repository.CarRepository;

import java.util.List;

public class CarService {
    private CarRepository carRepository;

    public List<Car> getAllCars() {
        return carRepository.findAll();
    }

    public Car getCarById(Long id) {
        return carRepository.findById(id).orElse(null);
    }

    public Car addCar(Car car) {
        return carRepository.save(car);
    }

    public Car updateCar(Car car) {
        return carRepository.save(car);
    }

    public void deleteCar(Long id) {
        carRepository.deleteById(id);
    }

}
