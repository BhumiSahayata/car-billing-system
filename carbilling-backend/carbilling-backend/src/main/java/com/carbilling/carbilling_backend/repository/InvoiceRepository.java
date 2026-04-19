package com.carbilling.carbilling_backend.repository;

import com.carbilling.carbilling_backend.model.Invoice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

public interface InvoiceRepository extends JpaRepository<Invoice, Long> {
}
