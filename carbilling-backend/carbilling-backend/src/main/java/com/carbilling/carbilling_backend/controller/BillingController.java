package com.carbilling.carbilling_backend.controller;

import com.carbilling.carbilling_backend.model.ServiceItem;
import com.carbilling.carbilling_backend.repository.ServiceItemRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api")
public class BillingController {

    @Autowired
    private ServiceItemRepository serviceItemRepository;

    // ===== SERVICES =====
    @GetMapping("/services")
    public List<ServiceItem> getAllServices() {
        return serviceItemRepository.findAll();
    }

    @PostMapping("/services")
    public ServiceItem addService(@RequestBody ServiceItem service) {
        return serviceItemRepository.save(service);
    }

    @DeleteMapping("/services/{id}")
    public void deleteService(@PathVariable Long id) {
        serviceItemRepository.deleteById(id);
    }
}
