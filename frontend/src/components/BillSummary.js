import React from "react";
import "../index.css";

function BillSummary({ selectedServices = [], onRemoveService }) {
  const total = selectedServices.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="card" style={{ marginTop: 20 }}>
      <div className="card-header">
        <h3 className="card-title">Bill Summary</h3>
        {selectedServices.length > 0 && (
          <span className="badge badge-green">
            {selectedServices.length} item{selectedServices.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {selectedServices.length === 0 ? (
        <div className="empty-state" style={{ padding: "28px 0" }}>
          <div className="empty-icon">🧾</div>
          <p>No items in bill yet.<br />Add services from the list.</p>
        </div>
      ) : (
        <>
          <ul style={{ listStyle: "none" }}>
            {selectedServices.map((item) => (
              <li key={item.name} className="bill-item">
                <div>
                  <div style={{ fontWeight: 500, fontSize: 14 }}>{item.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text3)" }}>
                    ₹{item.price} × {item.quantity || 1}
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>
                    ₹{(item.price * (item.quantity || 1)).toFixed(2)}
                  </span>
                  {/* ✅ Red remove button */}
                  <button
                    className="remove-btn"
                    onClick={() => onRemoveService(item.name)}
                  >
                    ✕ Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="bill-total">
            <span className="bill-total-label">Total Amount</span>
            <span className="bill-total-amt">₹{total.toFixed(2)}</span>
          </div>
        </>
      )}
    </div>
  );
}

export default BillSummary;