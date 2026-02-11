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
import CustomerCRUD from '../pages/customercrud/CustomerCRUD';
import CompanyCRUD from '../pages/companycrud/CompanyCRUD';
import CustomerList from '../pages/customercrud/CustomerList';
import CustomerForm from '../pages/customercrud/CustomerForm';
import UserCRUD from '../pages/usercrud/UserCRUD';
import UserProfile from '../pages/UserProfile';
import Dashboard from '../pages/Dashboard';
import ProtectedRoute from './ProtectedRoute';
import { ROLES } from '../utils/roles';
import { AlertTriangle, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const VerificationWarning = () => {
  const [visible, setVisible] = useState(true);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const needsVerification = user.requiresVerification;

  if (!needsVerification || !visible) return null;

  return (
    <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ zIndex: 1050, background: 'rgba(0,0,0,0.5)' }}>
      <div className="card shadow-lg border-0 animate-in zoom-in duration-300" style={{ maxWidth: '450px' }}>
        <div className="card-body p-4 text-center">
          <div className="mb-3 d-inline-flex p-3 rounded-circle bg-warning bg-opacity-10 text-warning">
            <AlertTriangle size={32} />
          </div>
          <h4 className="fw-bold mb-2">Email Verification Required</h4>
          <p className="text-muted mb-4 small">
            Your account is currently in a <strong>24-hour grace period</strong>.
            Please verify your email address to avoid account suspension.
          </p>
          <div className="d-grid gap-2">
            <button
              className="btn btn-primary"
              onClick={() => navigate('/reset-password', { state: { email: user.email, mode: 'verify' } })}
            >
              Verify Now
            </button>
            <button
              className="btn btn-link text-muted text-decoration-none small"
              onClick={() => setVisible(false)}
            >
              Remind me later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

function Layout() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Sidebar onExpandChange={setExpanded} />

      {/* Verification Warning Popup */}
      <VerificationWarning />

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
            <Route path="/" element={<Dashboard />} />
            <Route path="/profile" element={<UserProfile />} />

            {/* Invoice Routes */}
            <Route path="/invoices/create" element={<ProtectedRoute module="invoices" action="create"><CreateInvoice /></ProtectedRoute>} />
            <Route path="/invoices/list" element={<ProtectedRoute module="invoices" action="read"><InvoiceList /></ProtectedRoute>} />
            <Route path="/invoices/templates" element={<ProtectedRoute module="invoices" action="read"><InvoiceTemplates /></ProtectedRoute>} />
            <Route path="/invoices/template/:id" element={<ProtectedRoute module="invoices" action="read"><InvoiceDetailTemplate /></ProtectedRoute>} />
            <Route path="/invoices/recurring" element={<ProtectedRoute module="invoices" action="read"><RecurringInvoices /></ProtectedRoute>} />
            <Route path="/invoices/view" element={<ProtectedRoute module="invoices" action="read"><InvoiceView /></ProtectedRoute>} />

            {/* Company Routes */}
            <Route path="/company/crud" element={<ProtectedRoute module="companies" action="create"><CompanyCRUD initialView="add" /></ProtectedRoute>} />
            <Route path="/company/list" element={<ProtectedRoute module="companies" action="read"><CompanyCRUD initialView="list" /></ProtectedRoute>} />
            {/* Customer Routes */}
            <Route path="/customer/crud" element={<ProtectedRoute module="customers" action="create"><CustomerCRUD initialView="add" /></ProtectedRoute>} />
            <Route path="/customer/add" element={<ProtectedRoute module="customers" action="create"><CustomerForm initialView="add" /></ProtectedRoute>} />
            <Route path="/customer/list" element={<ProtectedRoute module="customers" action="read"><CustomerCRUD initialView="list" /></ProtectedRoute>} />

            {/* User Routes - Protected for ADMIN and SUPER_ADMIN only */}
            <Route
              path="/user/crud"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.SUPER_ADMIN]}>
                  <UserCRUD initialView="form" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/user/list"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.SUPER_ADMIN]}>
                  <UserCRUD initialView="list" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/user/permissions"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.SUPER_ADMIN]}>
                  <UserCRUD initialView="permissions" />
                </ProtectedRoute>
              }
            />

          </Routes>
        </div>
      </div>
    </div>
  );
}

export default Layout;
