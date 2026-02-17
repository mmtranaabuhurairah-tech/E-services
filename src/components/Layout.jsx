// src/components/Layout.jsx
import React, { useState, useEffect } from 'react';
import { Routes, Route, Form } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

// Invoice pages (ye sahi lag rahe hain)
import CreateInvoice from '../pages/CreateInvoice';
import InvoiceList from '../pages/InvoiceList';
import InvoiceTemplates from '../pages/InvoiceTemplates';
import RecurringInvoices from '../pages/RecurringInvoices';
import InvoiceDetailTemplate from '../pages/Templates/InvoiceDetailTemplate';
import InvoiceView from '../pages/InvoiceView';
import PaymentReceipts from '../pages/PaymentReceipts';

// Sales Orders
import CreateSalesOrder from '../pages/CreateSalesOrder';
import SalesOrderList from '../pages/SalesOrderList';
import SalesOrderView from '../pages/SalesOrderView';

// Quotations
import CreateQuotation from '../pages/CreateQuotation';
import QuotationList from '../pages/QuotationList';
import QuotationView from '../pages/QuotationView';

// Delivery Challans
import CreateDeliveryChallan from '../pages/CreateDeliveryChallan';
import DeliveryChallanList from '../pages/DeliveryChallanList';
import DeliveryChallanView from '../pages/DeliveryChallanView';

// Company pages – correct folder: companymcrud
import CustomerCRUD from '../pages/customercrud/CustomerCRUD';
import CompanyCRUD from '../pages/companycrud/CompanyCRUD';
import UserCRUD from '../pages/usercrud/UserCRUD';
import UserProfile from '../pages/UserProfile';
import Settings from '../pages/Settings';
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
  const [settings, setSettings] = useState({ theme: 'light', accentColor: '#3b82f6', glassmorphism: true });

  useEffect(() => {
    const loadSettings = () => {
      const saved = localStorage.getItem('app_settings');
      if (saved) {
        setSettings(JSON.parse(saved));
      }
    };
    loadSettings();
    window.addEventListener('settingsChanged', loadSettings);
    return () => window.removeEventListener('settingsChanged', loadSettings);
  }, []);

  const theme = settings.theme || 'light';
  const accentColor = settings.accentColor || '#3b82f6';

  return (
    <div
      className={`app-layout theme-${theme} ${settings.glassmorphism ? 'glass-enabled' : ''}`}
      style={{
        minHeight: '100vh',
        backgroundColor: theme === 'dark' ? '#0f172a' : '#f8f9fa',
        color: theme === 'dark' ? '#f8fafc' : '#1e293b',
        '--primary-color': accentColor,
        '--primary-glow': `${accentColor}33`
      }}
    >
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
            <Route path="/settings" element={<Settings />} />

            {/* Invoice Routes */}
            <Route path="/invoices/create" element={<ProtectedRoute module="invoices" action="create"><CreateInvoice /></ProtectedRoute>} />
            <Route path="/invoices/list" element={<ProtectedRoute module="invoices" action="read"><InvoiceList /></ProtectedRoute>} />
            <Route path="/invoices/templates" element={<ProtectedRoute module="invoices" action="read"><InvoiceTemplates /></ProtectedRoute>} />
            <Route path="/invoices/template/:id" element={<ProtectedRoute module="invoices" action="read"><InvoiceDetailTemplate /></ProtectedRoute>} />
            <Route path="/invoices/recurring" element={<ProtectedRoute module="invoices" action="read"><RecurringInvoices /></ProtectedRoute>} />
            <Route path="/invoices/view" element={<ProtectedRoute module="invoices" action="read"><InvoiceView /></ProtectedRoute>} />
            <Route path="/invoices/receipts" element={<ProtectedRoute module="payment_receipts" action="read"><PaymentReceipts /></ProtectedRoute>} />

            {/* Sales Order Routes */}
            <Route path="/sales-orders/create" element={<ProtectedRoute module="sales_orders" action="create"><CreateSalesOrder /></ProtectedRoute>} />
            <Route path="/sales-orders/list" element={<ProtectedRoute module="sales_orders" action="read"><SalesOrderList /></ProtectedRoute>} />
            <Route path="/sales-orders/view" element={<ProtectedRoute module="sales_orders" action="read"><SalesOrderView /></ProtectedRoute>} />

            {/* Quotation Routes */}
            <Route path="/quotations/create" element={<ProtectedRoute module="quotations" action="create"><CreateQuotation /></ProtectedRoute>} />
            <Route path="/quotations/list" element={<ProtectedRoute module="quotations" action="read"><QuotationList /></ProtectedRoute>} />
            <Route path="/quotations/view" element={<ProtectedRoute module="quotations" action="read"><QuotationView /></ProtectedRoute>} />

            {/* Delivery Challan Routes */}
            <Route path="/delivery-challans/create" element={<ProtectedRoute module="delivery_challans" action="create"><CreateDeliveryChallan /></ProtectedRoute>} />
            <Route path="/delivery-challans/list" element={<ProtectedRoute module="delivery_challans" action="read"><DeliveryChallanList /></ProtectedRoute>} />
            <Route path="/delivery-challans/view" element={<ProtectedRoute module="delivery_challans" action="read"><DeliveryChallanView /></ProtectedRoute>} />

            {/* Company Routes */}
            <Route path="/company/crud" element={<ProtectedRoute module="companies" action="create"><CompanyCRUD initialView="add" /></ProtectedRoute>} />
            <Route path="/company/list" element={<ProtectedRoute module="companies" action="read"><CompanyCRUD initialView="list" /></ProtectedRoute>} />
            {/* Customer Routes */}
            <Route path="/customer/crud" element={<ProtectedRoute module="customers" action="create"><CustomerCRUD initialView="add" /></ProtectedRoute>} />
            <Route path="/customer/add" element={<ProtectedRoute module="customers" action="create"><CustomerCRUD initialView="add" /></ProtectedRoute>} />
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
