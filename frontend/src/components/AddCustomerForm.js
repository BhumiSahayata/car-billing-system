import React, { useState } from "react";
import { addCustomer } from "../services/CustomerService";
import "../index.css";

const AddCustomerForm = () => {
  const [name,      setName]      = useState("");
  const [phone,     setPhone]     = useState("");
  const [carNumber, setCarNumber] = useState("");
  const [model,     setModel]     = useState("");
  const [alert,     setAlert]     = useState(null); // { type: 'success'|'error', msg }

  const showAlert = (type, msg) => {
    setAlert({ type, msg });
    setTimeout(() => setAlert(null), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !phone || !carNumber || !model) {
      showAlert("error", "Please fill in all fields.");
      return;
    }
    try {
      await addCustomer({ name, phone, carNumber, model });
      showAlert("success", "✓ Customer added successfully!");
      setName(""); setPhone(""); setCarNumber(""); setModel("");
    } catch (error) {
      console.error("Error adding customer:", error);
      showAlert("error", "✕ Failed to add customer. Please try again.");
    }
  };

  return (
    <div className="page-wrapper">
      <h1 className="page-title">Add Customer</h1>
      <p className="page-subtitle">Register a new customer and their vehicle details.</p>

      <div style={{ maxWidth: 520 }}>
        <div className="form-container">
          <h2>Customer Details</h2>

          {/* Alert Banner */}
          {alert && (
            <div className={`alert alert-${alert.type}`}>
              {alert.msg}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="e.g. Ramesh Patel"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                placeholder="e.g. 9876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label>Car Number</label>
                <input
                  type="text"
                  placeholder="e.g. MH 04 AB 1234"
                  value={carNumber}
                  onChange={(e) => setCarNumber(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Car Model</label>
                <input
                  type="text"
                  placeholder="e.g. Maruti Swift"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" style={{ marginTop: 8 }}>
              Add Customer
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddCustomerForm;