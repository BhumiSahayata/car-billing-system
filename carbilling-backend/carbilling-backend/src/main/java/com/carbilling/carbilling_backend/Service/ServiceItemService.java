package com.carbilling.carbilling_backend.Service;

import com.carbilling.carbilling_backend.model.ServiceItem;
import com.carbilling.carbilling_backend.repository.ServiceItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ServiceItemService {

    @Autowired
    private ServiceItemRepository serviceItemRepository;

    public List<ServiceItem> getAllServices() {
        return serviceItemRepository.findAll();
    }

    public ServiceItem getItemById(Long id) {
        return serviceItemRepository.findById(id).orElse(null);
    }

    public ServiceItem addItem(ServiceItem item) {
        return serviceItemRepository.save(item);
    }

    public ServiceItem updateItem(ServiceItem item) {
        return serviceItemRepository.save(item);
    }

    public void deleteItem(Long id) {
        serviceItemRepository.deleteById(id);
    }
}
