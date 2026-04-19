package com.carbilling.carbilling_backend.Service;

import com.carbilling.carbilling_backend.model.Customer;
import com.carbilling.carbilling_backend.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    // Add new customer
    public Customer addCustomer(Customer customer) {
        return customerRepository.save(customer);
    }

    // Get all customers
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    // Get customer by car number
    public Customer getCustomerByCarNumber(String carNumber) {
        return customerRepository.findByCar_CarNumber(carNumber);
    }
}
