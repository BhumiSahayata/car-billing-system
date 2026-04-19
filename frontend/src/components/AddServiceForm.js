import React, { useState } from "react";
import { addServiceItem } from "../services/api";
import "../index.css";

const AddServiceForm = ({ refreshServices }) => {
  const [name,  setName]  = useState("");
  const [price, setPrice] = useState("");
  const [alert, setAlert] = useState(null);

  const showAlert = (type, msg) => {
    setAlert({ type, msg });
    setTimeout(() => setAlert(null), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !price) {
      showAlert("error", "Please enter both service name and price.");
      return;
    }
    try {
      await addServiceItem({ name, price: parseFloat(price) });
      showAlert("success", "✓ Service added successfully!");
      setName("");
      setPrice("");
      if (refreshServices) refreshServices();
    } catch (err) {
      console.error("Error adding service:", err);
      showAlert("error", "✕ Failed to add service.");
    }
  };

  return (
    <div>
      {alert && (
        <div className={`alert alert-${alert.type}`} style={{ marginBottom: 14 }}>
          {alert.msg}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="add-service-form">
          <div className="form-group">
            <label>Service Name</label>
            <input
              type="text"
              placeholder="e.g. Engine Oil Change"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ marginBottom: 0 }}
            />
          </div>
          <div className="form-group" style={{ maxWidth: 140 }}>
            <label>Price (₹)</label>
            <input
              type="number"
              placeholder="e.g. 500"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              style={{ marginBottom: 0 }}
            />
          </div>
          {/* ✅ AMBER coloured Add Service button — clearly visible */}
          <button type="submit" className="btn btn-add-service" style={{ marginTop: 20, flexShrink: 0 }}>
            + Add Service
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddServiceForm;