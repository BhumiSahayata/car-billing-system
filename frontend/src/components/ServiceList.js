import React from "react";
import { deleteServiceItem } from "../services/api";
import "../index.css";

const ServiceList = ({
  defaultServices = [],
  customServices  = [],
  onAddService,
  loadServices,
}) => {
  /* ── merge & deduplicate ── */
  const validDefault = Array.isArray(defaultServices)
    ? defaultServices.filter((s) => s && s.name) : [];
  const validCustom  = Array.isArray(customServices)
    ? customServices.filter((s) => s && s.name)  : [];

  const combined = [...validDefault, ...validCustom];
  const uniqueServices = combined.filter((svc, idx, self) => {
    const n = svc?.name?.toLowerCase?.() || "";
    return idx === self.findIndex((s) => s?.name?.toLowerCase?.() === n);
  });

  /* ── delete handler ── */
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) return;
    try {
      await deleteServiceItem(id);
      alert("Service deleted successfully ✅");
      if (loadServices) loadServices();
    } catch (error) {
      if (error.response && error.response.status === 409) {
        alert("Cannot delete this service — it's already used in an invoice!");
      } else {
        console.error("Delete failed:", error);
        alert("Something went wrong while deleting ❌");
      }
    }
  };

  return (
    <div className="card" style={{ marginTop: 20 }}>
      <div className="card-header">
        <h3 className="card-title">Available Services</h3>
        <span className="badge badge-blue">{uniqueServices.length} total</span>
      </div>

      {uniqueServices.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔧</div>
          <p>No services available yet.</p>
        </div>
      ) : (
        <ul style={{ listStyle: "none" }}>
          {uniqueServices.map((service) => (
            <li key={service.id || service.name} className="service-item">
              <div>
                <div className="service-name">{service.name}</div>
              </div>

              <div className="service-actions">
                <span className="service-price">₹{service.price}</span>

                {/* ✅ Blue "Add to Bill" button */}
                <button
                  className="add-to-bill-btn"
                  onClick={() => onAddService(service)}
                >
                  + Add to Bill
                </button>

                {/* ✅ Red "Delete" button — bright & clear */}
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(service.id)}
                >
                  🗑 Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ServiceList;