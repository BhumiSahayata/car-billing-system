import axios from "axios";

// ✅ Define backend base URL
const BASE_URL = "http://localhost:8081/api";

// ---------- SERVICE ITEMS ----------
export const getServiceItems = () => axios.get(`${BASE_URL}/service-items`);
export const addServiceItem = (service) =>
  axios.post(`${BASE_URL}/service-items`, service);
export const deleteServiceItem = (id) =>
  axios.delete(`${BASE_URL}/service-items/${id}`);


// ---------- CUSTOMERS ----------
export const addCustomer = (customer) =>
  axios.post(`${BASE_URL}/customers`, customer);
export const getCustomers = () => axios.get(`${BASE_URL}/customers`);

// ---------- INVOICES ----------
export const createInvoice = (invoice) =>
  axios.post(`${BASE_URL}/invoices`, invoice);
export const getInvoices = () => axios.get(`${BASE_URL}/invoices`);
export const deleteInvoice = (id) =>
  axios.delete(`${BASE_URL}/invoices/${id}`);

// ---------- INVOICE SERVICE ITEMS ----------
export const getInvoiceServiceItems = (invoiceId) =>
  axios.get(`${BASE_URL}/invoice_service_items/invoices/${invoiceId}`);
