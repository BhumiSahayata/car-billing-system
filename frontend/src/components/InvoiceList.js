import React, { useEffect, useState } from "react";
import { getInvoices, deleteInvoice } from "../services/api";
import "./InvoiceList.css";
import "../index.css";

function InvoiceList() {
  const [invoices,   setInvoices]   = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => { loadInvoices(); }, []);

  const loadInvoices = async () => {
    try {
      const res = await getInvoices();
      setInvoices(res.data);
    } catch (error) {
      console.error("Failed to load invoices", error);
    }
  };

  const handleDelete = async (invoiceId) => {
    if (!window.confirm("Are you sure you want to delete this invoice?")) return;
    try {
      await deleteInvoice(invoiceId);
      loadInvoices();
    } catch (error) {
      console.error("Failed to delete invoice", error);
    }
  };

  const filtered = invoices.filter((inv) => {
    const term = searchTerm.toLowerCase();
    return (
      inv.customer?.name?.toLowerCase().includes(term) ||
      inv.invoiceId?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="page-wrapper">
      <h1 className="page-title">All Invoices</h1>
      <p className="page-subtitle">View, search, and manage all generated bills.</p>

      <div className="card">
        {/* Card Header with search */}
        <div className="card-header">
          <h3 className="card-title">Invoice History</h3>
          <input
            type="text"
            className="search-input"
            placeholder="Search by customer or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <p>{invoices.length === 0 ? "No invoices yet." : "No results match your search."}</p>
          </div>
        ) : (
          <div className="table-wrap" style={{ borderRadius: 10, border: "1px solid var(--border)" }}>
            <table>
              <thead>
                <tr>
                  <th>Invoice ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Services</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((inv) => (
                  <tr key={inv.id}>
                    <td>
                      <span className="badge badge-blue">{inv.invoiceId}</span>
                    </td>
                    <td>
                      <div style={{ fontWeight: 500 }}>{inv.customer?.name || "Unknown"}</div>
                      {inv.customer?.carNumber && (
                        <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "monospace" }}>
                          {inv.customer.carNumber}
                        </div>
                      )}
                    </td>
                    <td>
                      {inv.dateTime
                        ? new Date(inv.dateTime).toLocaleDateString("en-IN", {
                            day: "2-digit", month: "short", year: "numeric",
                          })
                        : "—"}
                    </td>
                    <td style={{ maxWidth: 220, color: "var(--text2)", fontSize: 13 }}>
                      {inv.services?.map((s) => s.name).join(", ") || "—"}
                    </td>
                    <td>
                      <strong style={{ fontFamily: "Syne, sans-serif", fontSize: 15 }}>
                        ₹{inv.totalAmount?.toFixed(2) || "0.00"}
                      </strong>
                    </td>
                    <td>
                      {/* ✅ Bright red delete button */}
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(inv.id)}
                      >
                        🗑 Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filtered.length > 0 && (
          <div style={{ marginTop: 14, fontSize: 12, color: "var(--text3)", textAlign: "right" }}>
            Showing {filtered.length} of {invoices.length} invoice{invoices.length !== 1 ? "s" : ""}
          </div>
        )}
      </div>
    </div>
  );
}

export default InvoiceList;