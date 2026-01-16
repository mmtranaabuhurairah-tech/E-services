// src/components/Layout.jsx
import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './Sidebar';
import CreateInvoice from '../pages/CreateInvoice';
import InvoiceList from '../pages/InvoiceList';
import InvoiceTemplates from '../pages/InvoiceTemplates';
import RecurringInvoices from '../pages/RecurringInvoices';
import InvoiceDetailTemplate from '../pages/Templates/InvoiceDetailTemplate'
import InvoiceView from '../pages/Invoiceview';

function Layout() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Sidebar onExpandChange={setExpanded} />
      <div
        style={{
          marginLeft: expanded ? '250px' : '80px',
          transition: 'margin-left 0.3s ease',
          padding: '40px',
          minHeight: '100vh',
        }}
      >
        <Routes>
          <Route path="/" element={<CreateInvoice />} />
          <Route path="/invoices/create" element={<CreateInvoice />} />
          <Route path="/invoices/list" element={<InvoiceList />} />
          <Route path="/invoices/templates" element={<InvoiceTemplates />} />
          <Route path="/invoices/templates" element={<InvoiceDetailTemplate/>} />
<Route path="/invoices/view" element={<InvoiceView />} />
        </Routes>
      </div>
    </div>
  );
}

export default Layout;