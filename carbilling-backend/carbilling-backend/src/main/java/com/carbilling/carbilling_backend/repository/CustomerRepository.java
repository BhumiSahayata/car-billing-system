package com.carbilling.carbilling_backend.repository;

import com.carbilling.carbilling_backend.model.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
    Customer findByCar_CarNumber(String carNumber);
}

