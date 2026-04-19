package com.carbilling.carbilling_backend.repository;

import com.carbilling.carbilling_backend.model.ServiceItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ServiceItemRepository extends JpaRepository<ServiceItem, Long> {
}