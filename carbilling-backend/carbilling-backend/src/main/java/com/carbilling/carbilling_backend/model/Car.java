package com.carbilling.carbilling_backend.model;

import jakarta.persistence.*;

@Entity
public class Car {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String carNumber;
    private String model;

    public Car() {}

    public Car(String carNumber, String model) {
        this.carNumber = carNumber;
        this.model = model;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCarNumber() { return carNumber; }
    public void setCarNumber(String carNumber) { this.carNumber = carNumber; }

    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }
}
