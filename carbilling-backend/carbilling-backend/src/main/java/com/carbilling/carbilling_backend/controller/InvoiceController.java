package com.carbilling.carbilling_backend.controller;

import com.carbilling.carbilling_backend.dto.InvoiceRequest;
import com.carbilling.carbilling_backend.model.Customer;
import com.carbilling.carbilling_backend.model.Invoice;
import com.carbilling.carbilling_backend.model.ServiceItem;
import com.carbilling.carbilling_backend.repository.CustomerRepository;
import com.carbilling.carbilling_backend.repository.InvoiceRepository;
import com.carbilling.carbilling_backend.repository.ServiceItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.DeleteMapping;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/invoices")
@CrossOrigin(origins = "http://localhost:3000")
public class InvoiceController {

    @Autowired
    private InvoiceRepository invoiceRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private ServiceItemRepository serviceItemRepository;

    @GetMapping
    public List<Invoice> getAllInvoices() {
        // ✅ Force-fetch services to avoid LazyInitialization issues
        List<Invoice> invoices = invoiceRepository.findAll();
        invoices.forEach(inv -> inv.getServices().size());
        return invoices;
    }

    @PostMapping
    public Invoice createInvoice(@RequestBody InvoiceRequest request) {
        Invoice invoice = new Invoice();

        // Generate invoice ID if not provided
        if (request.getInvoiceId() != null && !request.getInvoiceId().isBlank()) {
            invoice.setInvoiceId(request.getInvoiceId());
        } else {
            invoice.setInvoiceId("INV-" + System.currentTimeMillis());
        }

        invoice.setDateTime(LocalDateTime.now());

        // Attach customer
        Customer customer = customerRepository.findById(request.getCustomerId())
                .orElseThrow(() -> new RuntimeException("Customer not found with id: " + request.getCustomerId()));
        invoice.setCustomer(customer);

        // Attach services
        Set<ServiceItem> services = new HashSet<>();
        double total = 0.0;

        for (Long serviceId : request.getServiceIds()) {
            ServiceItem serviceItem = serviceItemRepository.findById(serviceId)
                    .orElseThrow(() -> new RuntimeException("Service not found with id: " + serviceId));
            services.add(serviceItem);
            total += serviceItem.getPrice();
        }

        invoice.setServices(services);
        invoice.setTotalAmount(total);

        // ✅ Save and return full invoice with all data
        Invoice saved = invoiceRepository.save(invoice);
        saved.getServices().size(); // trigger fetch
        return saved;
    }

    // ✅ ADD THIS METHOD JUST BEFORE THE FINAL CLOSING BRACE
    @DeleteMapping("/{id}")
    public void deleteInvoice(@PathVariable Long id) {
        invoiceRepository.deleteById(id);
    }
}
