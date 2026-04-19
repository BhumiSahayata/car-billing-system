import React from "react";
import "./InvoicePrint.css";
import "../index.css";

const InvoicePrint = ({ invoice }) => {
  if (!invoice) return <p style={{ color: "var(--text3)", padding: 20 }}>No invoice selected</p>;

  const subtotal = invoice.services?.reduce((sum, s) => sum + s.price, 0) || 0;
const gst = subtotal * 0.18; // 18% GST (optional)
const finalTotal = subtotal + gst;

  return (
    <div className="invoice-print-wrapper">
      {/* Header */}
      <div className="inv-top">
        <h2>🚗 CarBill Pro</h2>
        <p className="inv-meta">Tax Invoice / Bill of Supply</p>
        <div className="inv-ids">
          <div>
            <div className="label">Invoice No</div>
            <div className="value">{invoice.invoiceId}</div>
          </div>
          <div>
            <div className="label">Date</div>
            <div className="value">
              {new Date(invoice.dateTime).toLocaleDateString("en-IN", {
                day: "2-digit", month: "long", year: "numeric",
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Customer + Vehicle Info */}
      <div className="inv-body-row">
        <div className="inv-section">
          <h4>Customer Details</h4>
          <p>
            <strong>{invoice.customer?.name}</strong>
            <br />
            <span style={{ color: "var(--text2)" }}>{invoice.customer?.phone}</span>
          </p>
        </div>
        {(invoice.customer?.model || invoice.customer?.carNumber) && (
          <div className="inv-section">
            <h4>Vehicle Details</h4>
            <p>
              <strong>{invoice.customer?.model}</strong>
              {invoice.customer?.carNumber && (
                <>
                  <br />
                  <span style={{ color: "var(--text2)", fontFamily: "monospace" }}>
                    {invoice.customer.carNumber}
                  </span>
                </>
              )}
            </p>
          </div>
        )}
      </div>

      {/* Services Table */}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Service</th>
              <th style={{ textAlign: "right" }}>Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            {invoice.services?.map((s, i) => (
              <tr key={i}>
                <td style={{ color: "var(--text3)", width: 40 }}>{i + 1}</td>
                <td>{s.name}</td>
                <td style={{ textAlign: "right", fontWeight: 600 }}>₹{s.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Total */}
      <div className="inv-total-box">
  <div className="total-row">
    <span>Subtotal</span>
    <span>₹{subtotal}</span>
  </div>

  <div className="total-row">
    <span>GST (18%)</span>
    <span>₹{gst.toFixed(2)}</span>
  </div>

  <div className="total-row final">
    <span>Total Amount</span>
    <span>₹{finalTotal.toFixed(2)}</span>
  </div>
</div>

      {/* Footer */}
      <div className="inv-footer">
        <p>Thank you for choosing CarBill Pro! Visit again. 🚗</p>
      </div>
    </div>
  );
};

export default InvoicePrint;