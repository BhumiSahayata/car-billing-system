package com.carbilling.carbilling_backend.controller;

import com.carbilling.carbilling_backend.model.ServiceItem;
import com.carbilling.carbilling_backend.repository.ServiceItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/service-items")
public class ServiceItemController {

    @Autowired
    private ServiceItemRepository serviceItemRepository;

    // GET all service items
    @GetMapping
    public List<ServiceItem> getAllServiceItems() {
        return serviceItemRepository.findAll();
    }

    // ADD new service item
    @PostMapping
    public ServiceItem addServiceItem(@RequestBody ServiceItem serviceItem) {
        return serviceItemRepository.save(serviceItem);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteServiceItem(@PathVariable Long id) {
        try {
            serviceItemRepository.deleteById(id);
            return ResponseEntity.ok("Service deleted successfully");
        } catch (DataIntegrityViolationException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Cannot delete service: It is used in an invoice.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error deleting service: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ServiceItem updateServiceItem(@PathVariable Long id, @RequestBody ServiceItem serviceItem) {
        ServiceItem existing = serviceItemRepository.findById(id).orElseThrow();
        existing.setName(serviceItem.getName());
        existing.setPrice(serviceItem.getPrice());
        return serviceItemRepository.save(existing);
    }

}
