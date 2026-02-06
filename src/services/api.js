import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api',
});

// Add a request interceptor to include the Auth Token if it exists
API.interceptors.request.use((req) => {
    if (localStorage.getItem('token')) {
        req.headers.Authorization = `Bearer ${localStorage.getItem('token')}`;
    }
    return req;
});

export const fetchCompanies = () => API.get('/companies');
export const createCompany = (newCompany) => API.post('/companies', newCompany);
export const updateCompany = (id, updatedCompany) => API.put(`/companies/${id}`, updatedCompany);
export const deleteCompany = (id) => API.delete(`/companies/${id}`);

export const fetchCustomers = () => API.get('/customers');
export const createCustomer = (newCustomer) => API.post('/customers', newCustomer);
export const updateCustomer = (id, updatedCustomer) => API.put(`/customers/${id}`, updatedCustomer);
export const deleteCustomer = (id) => API.delete(`/customers/${id}`);

export const fetchInvoices = () => API.get('/invoices');
export const fetchInvoiceById = (id) => API.get(`/invoices/${id}`);
export const createInvoice = (newInvoice) => API.post('/invoices', newInvoice);
export const updateInvoice = (id, updatedInvoice) => API.put(`/invoices/${id}`, updatedInvoice);
export const deleteInvoice = (id) => API.delete(`/invoices/${id}`);
export const fetchNextInvoiceNumber = () => API.get('/invoices/next-number');

// Auth API
export const login = (formData) => API.post('/auth/login', formData);
export const register = (formData) => API.post('/auth/register', formData);

// Payment API
export const recordPayment = (paymentData) => API.post('/payments', paymentData);
export const fetchPaymentsByInvoice = (invoiceId) => API.get(`/payments/${invoiceId}`);

// Exporting specialized objects if needed, or just named exports
export default API;
