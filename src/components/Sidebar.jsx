import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { NavLink } from "react-router-dom";
import {
  FileText,
  PlusCircle,
  FolderOpen,
  RefreshCw,
  File,
  Building2,
  Users,
  Shield,
  ChevronDown,
  LayoutDashboard,
  Settings as SettingsIcon,
  ShoppingCart,
  ScrollText,
  DollarSign,
  Truck,
} from "lucide-react";

import { hasPermission } from '../utils/permissions';

const SidebarItem = ({ icon: Icon, text, children, expanded }) => {
  const [isOpen, setIsOpen] = useState(true);
  const hasChildren = !!children && (Array.isArray(children) ? children.length > 0 : true);

  // If children array exists but all are null/false (due to permission checks returning null/false), don't render
  const validChildren = React.Children.toArray(children).filter(child => child);

  if (validChildren.length === 0) return null;

  return (
    <div style={{ marginBottom: '0.5rem' }}>
      <div
        onClick={() => hasChildren && setIsOpen(!isOpen)}
        className={`sidebar-parent ${expanded ? '' : 'collapsed'}`}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '0.75rem 1rem',
          borderRadius: '0.75rem',
          cursor: hasChildren ? 'pointer' : 'default',
          color: 'rgba(255, 255, 255, 0.7)',
          transition: 'all 0.2s ease',
          justifyContent: expanded ? 'flex-start' : 'center',
        }}
      >
        <Icon size={expanded ? 20 : 24} strokeWidth={2} />
        {expanded && (
          <>
            <span style={{ flex: 1, fontWeight: 600, fontSize: '0.95rem' }}>
              {text}
            </span>
            {hasChildren && (
              <ChevronDown
                size={16}
                style={{
                  transform: isOpen ? 'rotate(0deg)' : 'rotate(-90deg)',
                  transition: 'transform 0.2s ease',
                }}
              />
            )}
          </>
        )}
      </div>

      {hasChildren && isOpen && expanded && (
        <div
          style={{
            marginLeft: '2.2rem',
            marginTop: '0.25rem',
            paddingLeft: '0.75rem',
            borderLeft: '2px solid rgba(255,255,255,0.1)',
          }}
        >
          {validChildren.map((child, idx) => (
            <div key={idx} style={{ marginBottom: '0.25rem' }}>
              {child}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};


const Sidebar = ({ onExpandChange }) => {
  const [expanded, setExpanded] = useState(false);
  const [settings, setSettings] = useState({ sidebarMode: 'hover', theme: 'light' });

  useEffect(() => {
    const loadSettings = () => {
      const saved = localStorage.getItem('app_settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        setSettings(parsed);
        if (parsed.sidebarMode === 'static') {
          handleExpand(true);
        } else {
          handleExpand(false);
        }
      }
    };

    loadSettings();
    window.addEventListener('settingsChanged', loadSettings);
    return () => window.removeEventListener('settingsChanged', loadSettings);
  }, []);

  const handleExpand = (value) => {
    // Only allow hover behavior if mode is 'hover'
    if (settings.sidebarMode === 'static' && !value) return; 
    setExpanded(value);
    if (onExpandChange) onExpandChange(value);
  };

  // Get role with fallback
  let userRole = localStorage.getItem('role');
  
  // If role not found, try to get from user object
  if (!userRole) {
    try {
      const userData = localStorage.getItem('user');
      if (userData) {
        const user = JSON.parse(userData);
        userRole = user.role || 'USER';
        // Save it for next time
        localStorage.setItem('role', userRole);
      } else {
        userRole = 'USER';
      }
    } catch (e) {
      userRole = 'USER';
    }
  }

  return (
    <>
      <style>{`
        .sidebar-parent:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #fff !important;
          transform: translateX(2px);
        }
        
        .sidebar-parent.collapsed:hover {
          background: rgba(255, 255, 255, 0.1);
        }
        
        .nav-link-item {
          transition: all 0.2s ease;
        }
        
        .nav-link-item:hover {
          background: rgba(255, 255, 255, 0.08);
          color: rgba(255, 255, 255, 0.9);
          transform: translateX(3px);
        }
        
        ::-webkit-scrollbar {
          width: 6px;
        }
        
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        
        ::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 3px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      `}</style>

      <div
        onMouseEnter={() => handleExpand(true)}
        onMouseLeave={() => handleExpand(false)}
        style={{
          height: '100vh',
          width: expanded ? '270px' : '80px',
          transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          background: settings.theme === 'dark' ? '#000000' : '#1e293b',
          borderRight: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '4px 0 24px rgba(0, 0, 0, 0.5)',
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          color: '#fff',
        }}
      >
        {/* Logo Section */}
        <div
          style={{
            padding: '1.5rem 1rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '85px',
          }}
        >
          {expanded ? (
            <img
              src="https://hrms.mightymediatech.com/storage/logos/3GkQyYXTkfJRJIcggL7DpDmX78fyugwBLqDUO209.png"
              alt="Company Logo"
              style={{ maxWidth: '180px', height: 'auto', filter: 'grayscale(1) brightness(1.2)' }}
            />
          ) : (
            <img
              src="https://hrms.mightymediatech.com/backend/assets/images/mmt%20favicon-01-01.png"
              alt="Logo"
              style={{ width: '44px', height: 'auto', borderRadius: '50%', filter: 'grayscale(1) brightness(1.2)' }}
            />
          )}
        </div>


        {/* Navigation */}
        <nav style={{ flex: 1, padding: '1rem 0.75rem', overflowY: 'auto' }}>
          {/* Dashboard */}
          <NavLink
            to="/"
            className="nav-link-item d-flex align-items-center gap-2 text-decoration-none mb-3"
            style={({ isActive }) => ({
              color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.7)',
              background: isActive ? 'var(--primary-color)' : 'transparent',
              boxShadow: isActive ? '0 8px 16px var(--primary-glow)' : 'none',
              padding: '0.75rem 1rem',
              borderRadius: '0.75rem',
              fontSize: '0.95rem',
              fontWeight: 600,
              justifyContent: expanded ? 'flex-start' : 'center',
            })}
          >
            <LayoutDashboard size={expanded ? 20 : 24} />
            {expanded && <span>Dashboard</span>}
          </NavLink>

          {/* Companies */}
          <SidebarItem icon={Building2} text="Companies" expanded={expanded}>
            {hasPermission('companies', 'create') && (
            <NavLink
              to="/company/crud"
              className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
              style={({ isActive }) => ({
                color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                background: isActive ? 'var(--primary-color)' : 'transparent',
                boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                padding: '0.65rem 0.85rem',
                borderRadius: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 600,
                position: 'relative',
                overflow: 'hidden',
              })}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: '4px',
                        background: '#fff',
                      }}
                    />
                  )}
                  <PlusCircle size={17} strokeWidth={2.5} />
                  <span>Add Company</span>
                </>
              )}
            </NavLink>
            )}

            {(hasPermission('companies', 'read') || hasPermission('companies', 'update') || hasPermission('companies', 'delete')) && (
            <NavLink
              to="/company/list"
              className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
              style={({ isActive }) => ({
                color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                background: isActive ? 'var(--primary-color)' : 'transparent',
                boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                padding: '0.65rem 0.85rem',
                borderRadius: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 600,
                position: 'relative',
                overflow: 'hidden',
              })}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: '4px',
                        background: '#fff',
                      }}
                    />
                  )}
                  <FolderOpen size={17} strokeWidth={2.5} />
                  <span>Company List</span>
                </>
              )}
            </NavLink>
            )}
          </SidebarItem>

          {/* Customers */}
          <SidebarItem icon={Users} text="Customers" expanded={expanded}>
            {hasPermission('customers', 'create') && (
            <NavLink
              to="/customer/crud"
              className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
              style={({ isActive }) => ({
                color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                background: isActive ? 'var(--primary-color)' : 'transparent',
                boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                padding: '0.65rem 0.85rem',
                borderRadius: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 600,
                position: 'relative',
                overflow: 'hidden',
              })}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: '4px',
                        background: '#fff',
                      }}
                    />
                  )}
                  <PlusCircle size={17} strokeWidth={2.5} />
                  <span>Add Customer</span>
                </>
              )}
            </NavLink>
            )}

            {(hasPermission('customers', 'read') || hasPermission('customers', 'update') || hasPermission('customers', 'delete')) && (
            <NavLink
              to="/customer/list"
              className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
              style={({ isActive }) => ({
                color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                background: isActive ? 'var(--primary-color)' : 'transparent',
                boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                padding: '0.65rem 0.85rem',
                borderRadius: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 600,
                position: 'relative',
                overflow: 'hidden',
              })}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: '4px',
                        background: '#fff',
                      }}
                    />
                  )}
                  <FolderOpen size={17} strokeWidth={2.5} />
                  <span>Customer List</span>
                </>
              )}
            </NavLink>
            )}
          </SidebarItem>

          {/* Invoices */}
          <SidebarItem icon={FileText} text="Invoices" expanded={expanded}>
            {hasPermission('invoices', 'create') && (
            <NavLink
              to="/invoices/create"
              className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
              style={({ isActive }) => ({
                color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                background: isActive ? 'var(--primary-color)' : 'transparent',
                boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                padding: '0.65rem 0.85rem',
                borderRadius: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 600,
                position: 'relative',
                overflow: 'hidden',
              })}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: '4px',
                        background: '#fff',
                      }}
                    />
                  )}
                  <PlusCircle size={17} strokeWidth={2.5} />
                  <span>Create Invoice</span>
                </>
              )}
            </NavLink>
            )}

            {(hasPermission('invoices', 'read') || hasPermission('invoices', 'update') || hasPermission('invoices', 'delete')) && (
            <>
              <NavLink
                to="/invoices/list"
                className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
                style={({ isActive }) => ({
                  color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                  background: isActive ? 'var(--primary-color)' : 'transparent',
                  boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  position: 'relative',
                  overflow: 'hidden',
                })}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: '4px',
                          background: '#fff',
                        }}
                      />
                    )}
                    <FolderOpen size={17} strokeWidth={2.5} />
                    <span>Invoice List</span>
                  </>
                )}
              </NavLink>
              {hasPermission('payment_receipts', 'read') && (
                <NavLink
                  to="/invoices/receipts"
                  className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
                  style={({ isActive }) => ({
                    color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                    background: isActive ? 'var(--primary-color)' : 'transparent',
                    boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '0.5rem',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    position: 'relative',
                    overflow: 'hidden',
                  })}
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <div
                          style={{
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: '4px',
                            background: '#fff',
                          }}
                        />
                      )}
                      <DollarSign size={17} strokeWidth={2.5} />
                      <span>Payment Receipts</span>
                    </>
                  )}
                </NavLink>
              )}
            </>
            )}

            {(hasPermission('invoices', 'read') || hasPermission('invoices', 'update') || hasPermission('invoices', 'delete')) && (
            <NavLink
              to="/invoices/templates?type=invoice"
              className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
              style={() => {
                const isActive = window.location.pathname === '/invoices/templates' && 
                                (window.location.search === '?type=invoice' || window.location.search === '');
                return {
                  color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                  background: isActive ? 'var(--primary-color)' : 'transparent',
                  boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  position: 'relative',
                  overflow: 'hidden',
                };
              }}
            >
              {() => {
                const isActive = window.location.pathname === '/invoices/templates' && 
                                (window.location.search === '?type=invoice' || window.location.search === '');
                return (
                  <>
                    {isActive && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: '4px',
                          background: '#fff',
                        }}
                      />
                    )}
                    <File size={17} strokeWidth={2.5} />
                    <span>Templates</span>
                  </>
                );
              }}
            </NavLink>
            )}
          </SidebarItem>

          {/* Sales Orders */}
          {(hasPermission('sales_orders', 'read') || hasPermission('sales_orders', 'create')) && (
          <SidebarItem icon={ShoppingCart} text="Sales Orders" expanded={expanded}>
            {hasPermission('sales_orders', 'create') && (
            <NavLink
              to="/sales-orders/create"
              className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
              style={({ isActive }) => ({
                color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                background: isActive ? 'var(--primary-color)' : 'transparent',
                boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                padding: '0.65rem 0.85rem',
                borderRadius: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 600,
                position: 'relative',
                overflow: 'hidden',
              })}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: '4px',
                        background: '#fff',
                      }}
                    />
                  )}
                  <PlusCircle size={17} strokeWidth={2.5} />
                  <span>Create Sales Order</span>
                </>
              )}
            </NavLink>
            )}

            {hasPermission('sales_orders', 'read') && (
            <>
              <NavLink
                to="/sales-orders/list"
                className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
                style={({ isActive }) => ({
                  color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                  background: isActive ? 'var(--primary-color)' : 'transparent',
                  boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  position: 'relative',
                  overflow: 'hidden',
                })}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: '4px',
                          background: '#fff',
                        }}
                      />
                    )}
                    <FolderOpen size={17} strokeWidth={2.5} />
                    <span>Sales Order List</span>
                  </>
                )}
              </NavLink>

              <NavLink
                to="/invoices/templates?type=sales_order"
                className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
                style={() => {
                  const isActive = window.location.pathname === '/invoices/templates' && 
                                  window.location.search === '?type=sales_order';
                  return {
                    color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                    background: isActive ? 'var(--primary-color)' : 'transparent',
                    boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '0.5rem',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    position: 'relative',
                    overflow: 'hidden',
                  };
                }}
              >
                {() => {
                  const isActive = window.location.pathname === '/invoices/templates' && 
                                  window.location.search === '?type=sales_order';
                  return (
                    <>
                      {isActive && (
                        <div
                          style={{
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: '4px',
                            background: '#fff',
                          }}
                        />
                      )}
                      <File size={17} strokeWidth={2.5} />
                      <span>Order Templates</span>
                    </>
                  );
                }}
              </NavLink>
            </>
            )}
          </SidebarItem>
          )}

          {/* Quotation & Estimates */}
          {(hasPermission('quotations', 'read') || hasPermission('quotations', 'create')) && (
          <SidebarItem icon={ScrollText} text="Quotation & Estimates" expanded={expanded}>
            {hasPermission('quotations', 'create') && (
            <NavLink
              to="/quotations/create"
              className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
              style={({ isActive }) => ({
                color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                background: isActive ? 'var(--primary-color)' : 'transparent',
                boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                padding: '0.65rem 0.85rem',
                borderRadius: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 600,
                position: 'relative',
                overflow: 'hidden',
              })}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: '4px',
                        background: '#fff',
                      }}
                    />
                  )}
                  <PlusCircle size={17} strokeWidth={2.5} />
                  <span>Create Quotation</span>
                </>
              )}
            </NavLink>
            )}

            {hasPermission('quotations', 'read') && (
            <>
              <NavLink
                to="/quotations/list"
                className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
                style={({ isActive }) => ({
                  color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                  background: isActive ? 'var(--primary-color)' : 'transparent',
                  boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  position: 'relative',
                  overflow: 'hidden',
                })}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: '4px',
                          background: '#fff',
                        }}
                      />
                    )}
                    <FolderOpen size={17} strokeWidth={2.5} />
                    <span>Quotation List</span>
                  </>
                )}
              </NavLink>

              <NavLink
                to="/invoices/templates?type=quotation"
                className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
                style={() => {
                  const isActive = window.location.pathname === '/invoices/templates' && 
                                  window.location.search === '?type=quotation';
                  return {
                    color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                    background: isActive ? 'var(--primary-color)' : 'transparent',
                    boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '0.5rem',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    position: 'relative',
                    overflow: 'hidden',
                  };
                }}
              >
                {() => {
                  const isActive = window.location.pathname === '/invoices/templates' && 
                                  window.location.search === '?type=quotation';
                  return (
                    <>
                      {isActive && (
                        <div
                          style={{
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: '4px',
                            background: '#fff',
                          }}
                        />
                      )}
                      <File size={17} strokeWidth={2.5} />
                      <span>Quotation Templates</span>
                    </>
                  );
                }}
              </NavLink>
            </>
            )}
          </SidebarItem>
          )}

          {/* Delivery Challans */}
          {(hasPermission('delivery_challans', 'read') || hasPermission('delivery_challans', 'create')) && (
          <SidebarItem icon={Truck} text="Logistics & Challans" expanded={expanded}>
            {hasPermission('delivery_challans', 'create') && (
            <NavLink
              to="/delivery-challans/create"
              className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
              style={({ isActive }) => ({
                color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                background: isActive ? 'var(--primary-color)' : 'transparent',
                boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                padding: '0.65rem 0.85rem',
                borderRadius: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 600,
                position: 'relative',
                overflow: 'hidden',
              })}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: '4px',
                        background: '#fff',
                      }}
                    />
                  )}
                  <PlusCircle size={17} strokeWidth={2.5} />
                  <span>Create Challan</span>
                </>
              )}
            </NavLink>
            )}

            {hasPermission('delivery_challans', 'read') && (
            <NavLink
              to="/delivery-challans/list"
              className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
              style={({ isActive }) => ({
                color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                background: isActive ? 'var(--primary-color)' : 'transparent',
                boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                padding: '0.65rem 0.85rem',
                borderRadius: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 600,
                position: 'relative',
                overflow: 'hidden',
              })}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: '4px',
                        background: '#fff',
                      }}
                    />
                  )}
                  <FolderOpen size={17} strokeWidth={2.5} />
                  <span>Challan List</span>
                </>
              )}
            </NavLink>
            )}

            {hasPermission('delivery_challans', 'read') && (
            <NavLink
                to="/invoices/templates?type=delivery_challan"
                className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
                style={({ isActive }) => {
                  const isActuallyActive = window.location.pathname === '/invoices/templates' && 
                                          window.location.search === '?type=delivery_challan';
                  return {
                    color: isActuallyActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                    background: isActuallyActive ? 'var(--primary-color)' : 'transparent',
                    boxShadow: isActuallyActive ? '0 8px 12px var(--primary-glow)' : 'none',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '0.5rem',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    position: 'relative',
                    overflow: 'hidden',
                  };
                }}
              >
                {() => {
                  const isActive = window.location.pathname === '/invoices/templates' && 
                                  window.location.search === '?type=delivery_challan';
                  return (
                    <>
                      {isActive && (
                        <div
                          style={{
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: '4px',
                            background: '#fff',
                          }}
                        />
                      )}
                      <File size={17} strokeWidth={2.5} />
                      <span>Challan Templates</span>
                    </>
                  );
                }}
              </NavLink>
            )}
          </SidebarItem>
          )}

          {/* Users - Only visible to ADMIN and SUPER_ADMIN */}
          {(userRole === 'ADMIN' || userRole === 'SUPER_ADMIN') && (
            <SidebarItem icon={Shield} text="Users" expanded={expanded}>
              <NavLink
                to="/user/crud"
                className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
                style={({ isActive }) => ({
                  color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                  background: isActive
                    ? 'var(--primary-color)'
                    : 'transparent',
                  boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  position: 'relative',
                  overflow: 'hidden',
                })}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: '4px',
                          background: '#000',
                        }}
                      />
                    )}
                    <PlusCircle size={17} strokeWidth={2.5} />
                    <span>Add User</span>
                  </>
                )}
              </NavLink>

              <NavLink
                to="/user/list"
                className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
                style={({ isActive }) => ({
                  color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                  background: isActive
                    ? 'var(--primary-color)'
                    : 'transparent',
                  boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  position: 'relative',
                  overflow: 'hidden',
                })}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: '4px',
                          background: '#000',
                        }}
                      />
                    )}
                    <FolderOpen size={17} strokeWidth={2.5} />
                    <span>User List</span>
                  </>
                )}
              </NavLink>

              <NavLink
                to="/user/permissions"
                className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
                style={({ isActive }) => ({
                  color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                  background: isActive
                    ? 'var(--primary-color)'
                    : 'transparent',
                  boxShadow: isActive ? '0 8px 12px var(--primary-glow)' : 'none',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  position: 'relative',
                  overflow: 'hidden',
                })}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: '4px',
                          background: '#000',
                        }}
                      />
                    )}
                    <Shield size={17} strokeWidth={2.5} />
                    <span>Permissions</span>
                  </>
                )}
              </NavLink>
            </SidebarItem>
          )}

          {/* Settings */}
          <NavLink
            to="/settings"
            className="nav-link-item d-flex align-items-center gap-2 text-decoration-none"
            style={({ isActive }) => ({
              color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.7)',
              background: isActive ? 'var(--primary-color)' : 'transparent',
              boxShadow: isActive ? '0 8px 24px var(--primary-glow)' : 'none',
              padding: '0.75rem 1rem',
              borderRadius: '0.75rem',
              fontSize: '0.95rem',
              fontWeight: 600,
              justifyContent: expanded ? 'flex-start' : 'center',
              marginTop: '0.5rem'
            })}
          >
            <SettingsIcon size={expanded ? 20 : 24} />
            {expanded && <span>Settings</span>}
          </NavLink>
        </nav>

        {/* Footer */}
        {expanded && (
          <div
            style={{
              padding: '0.75rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              fontSize: '0.75rem',
              color: 'rgba(255, 255, 255, 0.4)',
              textAlign: 'center',
            }}
          >
            v1.2.0 • Powered by MMT
          </div>
        )}
      </div>
    </>
  );
};

export default Sidebar;
// import { useState } from "react";
// import {
//   FileText,
//   PlusCircle,
//   FolderOpen,
//   RefreshCw,
//   File,
//   Building2,
//   Users,
//   ChevronDown,
// } from "lucide-react";

// const SidebarItem = ({ icon: Icon, text, children, expanded }) => {
//   const [isOpen, setIsOpen] = useState(true);
//   const hasChildren = !!children && (Array.isArray(children) ? children.length > 0 : true);

//   return (
//     <div style={{ marginBottom: '0.5rem' }}>
//       <div
//         onClick={() => hasChildren && setIsOpen(!isOpen)}
//         className={`sidebar-parent ${expanded ? '' : 'collapsed'}`}
//         style={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: '0.75rem',
//           padding: '0.75rem 1rem',
//           borderRadius: '0.75rem',
//           cursor: hasChildren ? 'pointer' : 'default',
//           color: 'rgba(255, 255, 255, 0.7)',
//           transition: 'all 0.2s ease',
//           justifyContent: expanded ? 'flex-start' : 'center',
//         }}
//       >
//         <Icon 
//           size={expanded ? 20 : 24} 
//           strokeWidth={2}
//         />
//         {expanded && (
//           <>
//             <span style={{ 
//               flex: 1, 
//               fontWeight: 600, 
//               fontSize: '0.95rem',
//             }}>
//               {text}
//             </span>
//             {hasChildren && (
//               <ChevronDown
//                 size={16}
//                 style={{
//                   transform: isOpen ? 'rotate(0deg)' : 'rotate(-90deg)',
//                   transition: 'transform 0.2s ease',
//                 }}
//               />
//             )}
//           </>
//         )}
//       </div>

//       {hasChildren && isOpen && expanded && (
//         <div style={{ 
//           marginLeft: '0.75rem', 
//           marginTop: '0.25rem',
//           paddingLeft: '0.75rem',
//           borderLeft: '2px solid rgba(255,255,255,0.1)',
//         }}>
//           {children && Array.isArray(children) && children.map((child, idx) => (
//             <div key={idx} style={{ marginBottom: '0.25rem' }}>
//               {child}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// const NavItem = ({ icon: Icon, text, active, onClick }) => {
//   return (
//     <div
//       onClick={onClick}
//       className={`nav-link-item ${active ? 'active' : ''}`}
//       style={{
//         display: 'flex',
//         alignItems: 'center',
//         gap: '0.6rem',
//         padding: '0.65rem 0.85rem',
//         borderRadius: '0.5rem',
//         fontSize: '0.875rem',
//         fontWeight: 500,
//         cursor: 'pointer',
//         color: active ? '#fff' : 'rgba(255, 255, 255, 0.6)',
//         background: active 
//           ? 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' 
//           : 'transparent',
//         boxShadow: active ? '0 4px 12px rgba(59, 130, 246, 0.3)' : 'none',
//         transition: 'all 0.2s ease',
//         position: 'relative',
//         overflow: 'hidden',
//       }}
//     >
//       {active && (
//         <div style={{
//           position: 'absolute',
//           left: 0,
//           top: 0,
//           bottom: 0,
//           width: '3px',
//           background: 'rgba(255, 255, 255, 0.5)',
//         }} />
//       )}
//       <Icon size={17} strokeWidth={2} />
//       <span>{text}</span>
//     </div>
//   );
// };

// export default function Sidebar() {
//   const [expanded, setExpanded] = useState(false);
//   const [activeLink, setActiveLink] = useState('companies-list');

//   return (
//     <>
//       <style>{`
//         .sidebar-parent:hover {
//           background: rgba(255, 255, 255, 0.08);
//           color: #fff !important;
//           transform: translateX(2px);
//         }
        
//         .nav-link-item:hover {
//           background: rgba(255, 255, 255, 0.06);
//           color: rgba(255, 255, 255, 0.9);
//           transform: translateX(3px);
//         }
        
//         .nav-link-item.active:hover {
//           background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
//           transform: translateX(3px);
//         }
        
//         .logo-glow {
//           filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.3));
//         }
        
//         ::-webkit-scrollbar {
//           width: 6px;
//         }
        
//         ::-webkit-scrollbar-track {
//           background: transparent;
//         }
        
//         ::-webkit-scrollbar-thumb {
//           background: rgba(255, 255, 255, 0.2);
//           border-radius: 3px;
//         }
        
//         ::-webkit-scrollbar-thumb:hover {
//           background: rgba(255, 255, 255, 0.3);
//         }
//       `}</style>
      
//       <div style={{
//         height: '100vh',
//         width: '100vw',
//         background: '#0f1117',
//         display: 'flex',
//       }}>
//         <div
//           onMouseEnter={() => setExpanded(true)}
//           onMouseLeave={() => setExpanded(false)}
//           style={{
//             width: expanded ? '270px' : '80px',
//             transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
//             background: 'linear-gradient(180deg, #1a1d23 0%, #141619 100%)',
//             borderRight: '1px solid rgba(255, 255, 255, 0.08)',
//             boxShadow: '4px 0 24px rgba(0, 0, 0, 0.3)',
//             display: 'flex',
//             flexDirection: 'column',
//             color: '#fff',
//           }}
//         >
//           {/* Logo Section */}
//           <div style={{
//             padding: '1.5rem 1rem',
//             borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
//             display: 'flex',
//             justifyContent: 'center',
//             alignItems: 'center',
//             minHeight: '85px',
//           }}>
//             {expanded ? (
//               <img
//                 src="https://mightymediatech.com/assets/mmt-favicon-01-e1717150448802.png"
//                 alt="Company Logo"
//                 style={{ maxWidth: '180px', height: 'auto' }}
//                 className="logo-glow"
//               />
//             ) : (
//               <img
//                 src="https://hrms.mightymediatech.com/backend/assets/images/mmt%20favicon-01-01.png"
//                 alt="Logo"
//                 style={{ width: '44px', height: 'auto', borderRadius: '50%' }}
//                 className="logo-glow"
//               />
//             )}
//           </div>

//           {/* Navigation */}
//           <nav style={{
//             flex: 1,
//             padding: '1rem 0.75rem',
//             overflowY: 'auto',
//           }}>
//             {/* Companies */}
//             <SidebarItem icon={Building2} text="Companies" expanded={expanded}>
//               {[
//                 <NavItem 
//                   key="companies-create"
//                   icon={PlusCircle} 
//                   text="Add Company"
//                   active={activeLink === 'companies-create'}
//                   onClick={() => setActiveLink('/company/create')}
//                 />,
//                 <NavItem 
//                   key="companies-list"
//                   icon={FolderOpen} 
//                   text="Company List"
//                   active={activeLink === 'companies-list'}
//                   onClick={() => setActiveLink('companies-list')}
//                 />
//               ]}
//             </SidebarItem>

//             {/* Customers */}
//             <SidebarItem icon={Users} text="Customers" expanded={expanded}>
//               {[
//                 <NavItem 
//                   key="customers-create"
//                   icon={PlusCircle} 
//                   text="Add Customer"
//                   active={activeLink === 'customers-create'}
//                   onClick={() => setActiveLink('customers-create')}
//                 />,
//                 <NavItem 
//                   key="customers-list"
//                   icon={FolderOpen} 
//                   text="Customer List"
//                   active={activeLink === 'customers-list'}
//                   onClick={() => setActiveLink('customers-list')}
//                 />
//               ]}
//             </SidebarItem>

//             {/* Invoices */}
//             <SidebarItem icon={FileText} text="Invoices" expanded={expanded}>
//               {[
//                 <NavItem 
//                   key="invoices-create"
//                   icon={PlusCircle} 
//                   text="Create Invoice"
//                   active={activeLink === 'invoices-create'}
//                   onClick={() => setActiveLink('invoices-create')}
//                 />,
//                 <NavItem 
//                   key="invoices-list"
//                   icon={FolderOpen} 
//                   text="Invoice List"
//                   active={activeLink === 'invoices-list'}
//                   onClick={() => setActiveLink('invoices-list')}
//                 />,
//                 <NavItem 
//                   key="invoices-templates"
//                   icon={File} 
//                   text="Templates"
//                   active={activeLink === 'invoices-templates'}
//                   onClick={() => setActiveLink('invoices-templates')}
//                 />,
//                 <NavItem 
//                   key="invoices-recurring"
//                   icon={RefreshCw} 
//                   text="Recurring"
//                   active={activeLink === 'invoices-recurring'}
//                   onClick={() => setActiveLink('invoices-recurring')}
//                 />,
//                 <NavItem 
//                   key="invoices-view"
//                   icon={FileText} 
//                   text="View Invoice"
//                   active={activeLink === 'invoices-view'}
//                   onClick={() => setActiveLink('invoices-view')}
//                 />
//               ]}
//             </SidebarItem>
//           </nav>

//           {/* Footer */}
//           {expanded && (
//             <div style={{
//               padding: '0.75rem',
//               borderTop: '1px solid rgba(255, 255, 255, 0.08)',
//               fontSize: '0.75rem',
//               color: 'rgba(255, 255, 255, 0.4)',
//               textAlign: 'center',
//             }}>
//               v1.2.0 • Powered by MMT
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// }