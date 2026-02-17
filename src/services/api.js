import axios from 'axios';

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Add a request interceptor to include the Auth Token and Active Company ID
API.interceptors.request.use((req) => {
    if (localStorage.getItem('token')) {
        req.headers.Authorization = `Bearer ${localStorage.getItem('token')}`;
    }
    const activeCompanyId = localStorage.getItem('activeCompanyId');
    if (activeCompanyId) {
        req.headers['x-company-id'] = activeCompanyId;
    }
    return req;
});

export const fetchCompanies = () => API.get('/companies');
export const createCompany = (newCompany) => API.post('/companies', newCompany);
export const updateCompany = (id, updatedCompany) => API.put(`/companies/${id}`, updatedCompany);
export const fetchCompanyById = (id) => API.get(`/companies/${id}`);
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
export const fetchNextNumber = (type = 'invoice') => API.get(`/invoices/next-number?type=${type}`);
export const sendDocumentEmail = (id, data) => API.post(`/invoices/${id}/send-email`, data);

// Sales Orders (using Invoice endpoint with type)
export const fetchSalesOrders = () => API.get('/invoices?type=sales_order');
export const createSalesOrder = (newOrder) => API.post('/invoices', { ...newOrder, type: 'sales_order' });
export const updateSalesOrder = (id, updatedOrder) => API.put(`/invoices/${id}`, updatedOrder);
export const deleteSalesOrder = (id) => API.delete(`/invoices/${id}`);

// Quotations (using Invoice endpoint with type)
export const fetchQuotations = () => API.get('/invoices?type=quotation');
export const createQuotation = (newQuotation) => API.post('/invoices', { ...newQuotation, type: 'quotation' });
export const updateQuotation = (id, updatedQuotation) => API.put(`/invoices/${id}`, updatedQuotation);
export const deleteQuotation = (id) => API.delete(`/invoices/${id}`);

// Delivery Challans
export const fetchDeliveryChallans = () => API.get('/invoices?type=delivery_challan');
export const createDeliveryChallan = (newChallan) => API.post('/invoices', { ...newChallan, type: 'delivery_challan' });
export const updateDeliveryChallan = (id, updatedChallan) => API.put(`/invoices/${id}`, updatedChallan);
export const deleteDeliveryChallan = (id) => API.delete(`/invoices/${id}`);

// Auth API
export const login = (formData) => API.post('/auth/login', formData);
export const register = (formData) => API.post('/auth/register', formData);

// Payment API
export const recordPayment = (paymentData) => API.post('/payments', paymentData);
export const fetchPaymentsByInvoice = (invoiceId) => API.get(`/payments/${invoiceId}`);

// Users
export const fetchUsers = () => API.get('/users');
export const fetchUserById = (id) => API.get(`/users/${id}`);
export const createUser = (userData) => API.post('/users', userData);
export const updateUser = (id, userData) => API.put(`/users/${id}`, userData);
export const deleteUser = (id) => API.delete(`/users/${id}`);
export const fetchUserStats = () => API.get('/users/stats');
export const exportUserData = () => API.get('/users/export', { responseType: 'blob' });

// Auth
export const verifyOTP = (data) => API.post('/auth/verify', data);
export const requestPasswordReset = (email) => API.post('/users/request-reset', { email });
export const resetPassword = (data) => API.post('/users/reset-password', data);
export const requestProfileOTP = () => API.post('/users/profile/request-otp');

export default API;
