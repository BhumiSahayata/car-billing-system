import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import ServiceList from "./components/ServiceList";
import AddServiceForm from "./components/AddServiceForm";
import BillSummary from "./components/BillSummary";
import AddCustomerForm from "./components/AddCustomerForm";
import InvoiceForm from "./components/InvoiceForm";
import InvoiceList from "./components/InvoiceList";
import { getServiceItems } from "./services/api";
import "./index.css";



function App() {
  const [services, setServices] = useState([]);
  const [selectedServices, setSelectedServices] = useState([]);

  // Default permanent services
  const defaultServices = [
    { id: 1, name: "Oil Change", price: 500 },
    { id: 2, name: "Brake Repair", price: 1500 },
    { id: 3, name: "Car Wash", price: 300 },
    { id: 4, name: "AC Checkup", price: 800 },
    { id: 5, name: "Tire Replacement", price: 2500 },
  ];

  // Fetch all services from backend
  const loadServices = async () => {
    try {
      const response = await getServiceItems();
      setServices(response.data);
    } catch (error) {
      console.error("Error fetching services:", error);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  // Add service to bill
  const handleAddService = (service) => {
    const existing = selectedServices.find((s) => s.name === service.name);
    if (existing) {
      const updated = selectedServices.map((s) =>
        s.name === service.name ? { ...s, quantity: s.quantity + 1 } : s
      );
      setSelectedServices(updated);
    } else {
      setSelectedServices([...selectedServices, { ...service, quantity: 1 }]);
    }
  };

  // Remove service from bill
  const handleRemoveService = (name) => {
    const updated = selectedServices.filter((s) => s.name !== name);
    setSelectedServices(updated);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Header />

        <div className="container mx-auto p-4">
          <Routes>
            {/* Home page with service list and billing */}
            <Route
              path="/"
              element={
                <>
                  <AddServiceForm refreshServices={loadServices} />
                  <ServiceList
                    defaultServices={defaultServices}
                    customServices={services}
                    onAddService={handleAddService}
                  />
                  <BillSummary
                    selectedServices={selectedServices}
                    onRemoveService={handleRemoveService}
                  />
                </>
              }
            />
            <Route path="/add-customer" element={<AddCustomerForm />} />
            <Route path="/generate-invoice" element={<InvoiceForm />} />
            <Route path="/view-invoices" element={<InvoiceList />} />
           
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
