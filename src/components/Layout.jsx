// src/components/Layout.jsx
import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './Sidebar';

// Invoice pages (ye sahi lag rahe hain)
import CreateInvoice from '../pages/CreateInvoice';
import InvoiceList from '../pages/InvoiceList';
import InvoiceTemplates from '../pages/InvoiceTemplates';
import RecurringInvoices from '../pages/RecurringInvoices';
import InvoiceDetailTemplate from '../pages/Templates/InvoiceDetailTemplate';
import InvoiceView from '../pages/Invoiceview';           // ← note: Invoiceview.jsx (small 'v')

// Company pages – correct folder: companymcrud
import CompanyList from '../pages/companycrud/CompanyList';
import CompanyForm from '../pages/companycrud/CompanyForm';
import CompanyView from '../pages/companycrud/CompanyView';

// Customer pages – correct folder: customermcrud
import CustomerList from '../pages/customercrud/CustomerList';
import CustomerForm from '../pages/customercrud/CustomerForm';
import CustomerView from '../pages/customercrud/CustomerView';

function Layout() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Sidebar onExpandChange={setExpanded} />

      <div
        style={{
          marginLeft: expanded ? '270px' : '80px',
          transition: 'margin-left 0.3s ease',
          padding: '40px',
          minHeight: '100vh',
        }}
      >
        <Routes>
          <Route path="/" element={<CreateInvoice />} />

          {/* Invoice Routes */}
          <Route path="/invoices/create" element={<CreateInvoice />} />
          <Route path="/invoices/list" element={<InvoiceList />} />
          <Route path="/invoices/templates" element={<InvoiceTemplates />} />
          <Route path="/invoices/template/:id" element={<InvoiceDetailTemplate />} />
          <Route path="/invoices/recurring" element={<RecurringInvoices />} />
          <Route path="/invoices/view/:id" element={<InvoiceView />} />

          {/* Company Routes */}
          <Route path="/company/list" element={<CompanyList />} />
          <Route path="/company/create" element={<CompanyForm />} />
          <Route path="/company/edit/:id" element={<CompanyForm />} />
          <Route path="/company/view/:id" element={<CompanyView />} />

          {/* Customer Routes */}
          <Route path="/customer/list" element={<CustomerList />} />
          <Route path="/customer/create" element={<CustomerForm />} />
          <Route path="/customer/edit/:id" element={<CustomerForm />} />
          <Route path="/customer/view/:id" element={<CustomerView />} />
        </Routes>
      </div>
    </div>
  );
}

export default Layout;