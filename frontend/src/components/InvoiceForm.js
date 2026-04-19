import React, { useEffect, useState } from "react";
import { createInvoice, getCustomers, getServiceItems } from "../services/api";
import InvoicePrint from "./InvoicePrint";
import "./InvoiceForm.css";
import "../index.css";

function InvoiceForm() {
  const [customers,        setCustomers]        = useState([]);
  const [serviceItems,     setServiceItems]     = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [selectedServices, setSelectedServices] = useState([]);
  const [generatedInvoice, setGeneratedInvoice] = useState(null);
  const [loading,          setLoading]          = useState(false);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const [customerRes, serviceRes] = await Promise.all([
        getCustomers(),
        getServiceItems(),
      ]);
      setCustomers(customerRes.data);
      setServiceItems(serviceRes.data);
    } catch (error) {
      console.error("Error loading data:", error);
      alert("Failed to load customers or services");
    }
  };

  const toggleService = (id) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCustomer || selectedServices.length === 0) {
      alert("Please select a customer and at least one service.");
      return;
    }
    setLoading(true);
    const invoiceData = { customerId: selectedCustomer, serviceIds: selectedServices };
    try {
      const response = await createInvoice(invoiceData);
      setGeneratedInvoice(response.data);
      setSelectedCustomer("");
      setSelectedServices([]);
    } catch (error) {
      console.error(error);
      alert("Failed to create invoice");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <h1 className="page-title">Generate Invoice</h1>
      <p className="page-subtitle">Choose a customer and the services they need.</p>

      <div className="invoice-form-container">
        <h2>New Invoice</h2>

        <form onSubmit={handleSubmit}>
          {/* Customer Select */}
          <label>Select Customer</label>
          <select
            value={selectedCustomer}
            onChange={(e) => setSelectedCustomer(e.target.value)}
            required
          >
            <option value="">-- Choose a customer --</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} {c.carNumber ? `(${c.carNumber})` : ""}
              </option>
            ))}
          </select>

          {/* Services */}
          <label>Select Services</label>
          <div className="service-list">
            {serviceItems.length > 0 ? (
              serviceItems.map((item) => (
                <div
                  key={item.id}
                  className="service-item-check"
                  onClick={() => toggleService(item.id)}
                >
                  <label onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      value={item.id}
                      checked={selectedServices.includes(item.id)}
                      onChange={() => toggleService(item.id)}
                    />
                    {item.name}
                  </label>
                  <span style={{ fontWeight: 600, color: "var(--blue)", fontSize: 14 }}>
                    ₹{item.price}
                  </span>
                </div>
              ))
            ) : (
              <p className="no-service-text">No services available</p>
            )}
          </div>

          {/* Selected count */}
          {selectedServices.length > 0 && (
            <div style={{
              background: "var(--blue-light)",
              border: "1px solid var(--blue-mid)",
              borderRadius: 8,
              padding: "10px 14px",
              fontSize: 13,
              color: "#1E40AF",
              marginBottom: 16,
              fontWeight: 500,
            }}>
              ✓ {selectedServices.length} service{selectedServices.length !== 1 ? "s" : ""} selected
            </div>
          )}

          <button type="submit" className="generate-btn" disabled={loading}>
            {loading ? "Generating..." : "Generate Invoice →"}
          </button>
        </form>

        {/* Generated Invoice Preview */}
        {generatedInvoice && (
          <div>
            <InvoicePrint invoice={generatedInvoice} />
            <button className="print-btn" onClick={() => window.print()}>
              🖨️ Print / Save Bill
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default InvoiceForm;