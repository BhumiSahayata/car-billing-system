import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../index.css";

const Header = () => {
  const location = useLocation();

  const links = [
    { to: "/",                 label: "Dashboard"        },
    { to: "/add-customer",     label: "Add Customer"     },
    { to: "/generate-invoice", label: "Generate Invoice" },
    { to: "/view-invoices",    label: "View Invoices"    },
  ];

  return (
    <header>
      <div className="nav-container">
        <div className="logo">
          <span>🚗</span> CarBill Pro
        </div>
        <nav className="nav-links">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={location.pathname === link.to ? "active" : ""}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;