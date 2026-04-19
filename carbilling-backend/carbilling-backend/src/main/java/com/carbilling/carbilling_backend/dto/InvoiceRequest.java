package com.carbilling.carbilling_backend.dto;

import java.util.List;

public class InvoiceRequest {
    private String invoiceId;
    private List<Long> serviceIds;
    private Long customerId;

    // getters / setters
    public String getInvoiceId() { return invoiceId; }
    public void setInvoiceId(String invoiceId) { this.invoiceId = invoiceId; }

    public List<Long> getServiceIds() { return serviceIds; }
    public void setServiceIds(List<Long> serviceIds) { this.serviceIds = serviceIds; }

    public Long getCustomerId() { return customerId; }
    public void setCustomerId(Long customerId) { this.customerId = customerId; }
}
