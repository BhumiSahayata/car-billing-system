import axios from "axios";

const API_BASE = "http://localhost:8081/api";

// ✅ Function to add customer
export const addCustomer = (customer) => axios.post(`${API_BASE}/customers`, customer);

// ✅ If you also need to fetch customers later
export const getCustomers = () => axios.get(`${API_BASE}/customers`);
