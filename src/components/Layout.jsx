// src/components/Layout.jsx
import React, { useState } from 'react';
import { Routes, Route, Form } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

// Invoice pages (ye sahi lag rahe hain)
import CreateInvoice from '../pages/CreateInvoice';
import InvoiceList from '../pages/InvoiceList';
import InvoiceTemplates from '../pages/InvoiceTemplates';
import RecurringInvoices from '../pages/RecurringInvoices';
import InvoiceDetailTemplate from '../pages/Templates/InvoiceDetailTemplate';
import InvoiceView from '../pages/Invoiceview';           // ← note: Invoiceview.jsx (small 'v')

// Company pages – correct folder: companymcrud
import CompanyList from '../pages/companycrud/CompanyList';
import CustomerCRUD from '../pages/customercrud/CustomerCRUD';
import CompanyCRUD from '../pages/companycrud/CompanyCRUD';
import CustomerList from '../pages/customercrud/CustomerList';
import CustomerForm from '../pages/customercrud/CustomerForm';
import UserCRUD from '../pages/usercrud/UserCRUD';
import UserProfile from '../pages/UserProfile';

function Layout() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Sidebar onExpandChange={setExpanded} />

      <div
        style={{
          marginLeft: expanded ? '270px' : '80px',
          transition: 'margin-left 0.3s ease',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <Navbar />

        <div style={{ padding: '40px', flex: 1 }}>
          <Routes>
            <Route path="/" element={<CreateInvoice />} />
            <Route path="/profile" element={<UserProfile />} />

            {/* Invoice Routes */}
            <Route path="/invoices/create" element={<CreateInvoice />} />
            <Route path="/invoices/list" element={<InvoiceList />} />
            <Route path="/invoices/templates" element={<InvoiceTemplates />} />
            <Route path="/invoices/template/:id" element={<InvoiceDetailTemplate />} />
            <Route path="/invoices/recurring" element={<RecurringInvoices />} />
            <Route path="/invoices/view" element={<InvoiceView />} />

            {/* Company Routes */}
            <Route path="/company/crud" element={<CompanyCRUD />} />
            <Route path="/company/list" element={<CompanyList />} />
            {/* Customer Routes */}
            <Route path="/customer/crud" element={<CustomerCRUD initialView="add" />} />
            <Route path="/customer/add" element={<CustomerForm initialView="add" />} />
            <Route path="/customer/list" element={<CustomerCRUD initialView="list" />} />

            {/* User Routes */}
            <Route path="/user/crud" element={<UserCRUD initialView="form" />} />
            <Route path="/user/list" element={<UserCRUD initialView="list" />} />

          </Routes>
        </div>
      </div>
    </div>
  );
}

export default Layout;