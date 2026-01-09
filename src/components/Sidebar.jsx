import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { NavLink } from "react-router-dom";
import {
  FileText,
  PlusCircle,
  FolderOpen,
  RefreshCw,
  File,
} from "lucide-react";

const SidebarItem = ({ icon: Icon, text, children, expanded }) => {
  const [isOpen, setIsOpen] = useState(true);
  const hasChildren = Array.isArray(children) ? children.length > 0 : !!children;

  return (
    <div className="mb-2">
      <div
        onClick={() => hasChildren && setIsOpen(!isOpen)}
        className="d-flex align-items-center gap-3 px-3 py-2 text-light rounded cursor-pointer"
        style={{
          cursor: 'pointer',
          transition: 'all 0.2s',
        }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#495057'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
      >
        <Icon size={expanded ? 20 : 28} />
        {expanded && (
          <>
            <span className="flex-grow-1">{text}</span>
          </>
        )}
      </div>

      {hasChildren && isOpen && expanded && (
        <div className="ms-4 mt-2">{children}</div>
      )}
    </div>
  );
};

const Sidebar = ({ onExpandChange }) => {
  const [expanded, setExpanded] = useState(false);

  const handleExpand = (value) => {
    setExpanded(value);
    if (onExpandChange) {
      onExpandChange(value);
    }
  };

  return (
    <div
      onMouseEnter={() => handleExpand(true)}
      onMouseLeave={() => handleExpand(false)}
      className="vh-100 bg-dark text-white position-fixed start-0 top-0 d-flex flex-column"
      style={{
        width: expanded ? '250px' : '80px',
        transition: 'width 0.3s ease',
        zIndex: 1000,
      }}
    >
      {/* Logo */}
      <div className="px-3 py-4 border-bottom border-secondary text-center">
        {expanded ? (
          <img
            src="https://mightymediatech.com/assets/mmt-favicon-01-e1717150448802.png"
            className="invoice-logo-dark"
            alt="img"
            style={{
              maxWidth: '160px',
              height: 'auto'
            }}
          />
        ) : (
          <img
            src="https://hrms.mightymediatech.com/backend/assets/images/mmt%20favicon-01-01.png"
            className="invoice-logo-dark"
            alt="img"
            style={{
              maxWidth: '45px',
              height: 'auto'
            }}
          />  
        )}
      </div>

      {/* Menu */}
      <nav className="flex-grow-1 px-3 py-3 overflow-auto">
        <SidebarItem icon={FileText} text="Invoices" expanded={expanded}>
          <NavLink
            to="/invoices/create"
            className="d-flex align-items-center gap-2 px-3 py-2 rounded text-decoration-none text-secondary mb-1"
            style={({ isActive }) => ({
              backgroundColor: isActive ? '#0d6efd' : 'transparent',
              color: isActive ? 'white' : '#6c757d',
              transition: 'all 0.2s',
            })}
          >
            <PlusCircle size={16} />
            <span className="small">Create Invoice</span>
          </NavLink>

          <NavLink
            to="/invoices/list"
            className="d-flex align-items-center gap-2 px-3 py-2 rounded text-decoration-none text-secondary mb-1"
            style={({ isActive }) => ({
              backgroundColor: isActive ? '#0d6efd' : 'transparent',
              color: isActive ? 'white' : '#6c757d',
              transition: 'all 0.2s',
            })}
          >
            <FolderOpen size={16} />
            <span className="small">Invoice List</span>
          </NavLink>

          <NavLink
            to="/invoices/templates"
            className="d-flex align-items-center gap-2 px-3 py-2 rounded text-decoration-none text-secondary mb-1"
            style={({ isActive }) => ({
              backgroundColor: isActive ? '#0d6efd' : 'transparent',
              color: isActive ? 'white' : '#6c757d',
              transition: 'all 0.2s',
            })}
          >
            <File size={16} />
            <span className="small">Invoice Templates</span>
          </NavLink>

          <NavLink
            to="/invoices/recurring"
            className="d-flex align-items-center gap-2 px-3 py-2 rounded text-decoration-none text-secondary mb-1"
            style={({ isActive }) => ({
              backgroundColor: isActive ? '#0d6efd' : 'transparent',
              color: isActive ? 'white' : '#6c757d',
              transition: 'all 0.2s',
            })}
          >
            <RefreshCw size={16} />
            <span className="small">Recurring Invoices</span>
          </NavLink>
          <NavLink
            to="/invoices/InvoiceDetailTemplate"
            className="d-flex align-items-center gap-2 px-3 py-2 rounded text-decoration-none text-secondary mb-1"
            style={({ isActive }) => ({
              backgroundColor: isActive ? '#0d6efd' : 'transparent',
              color: isActive ? 'white' : '#6c757d',
              transition: 'all 0.2s',
            })}
          >
            <RefreshCw size={16} />
            <span className="small">InvoiceDetailTemplate</span>
          </NavLink>
        </SidebarItem>
      </nav>
    </div>
  );
};

export default Sidebar;