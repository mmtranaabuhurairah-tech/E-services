import React, { useState, useEffect, useRef } from 'react';
import { 
  Download, 
  PlusCircle, 
  Search, 
  Filter, 
  SortDesc, 
  Grid3x3, 
  GripVertical,
  MoreVertical,
  Pencil,
  Trash2,
  Send,
  FileDown,
  RotateCw,
  Copy,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  ChevronDown
} from 'lucide-react';

const InvoiceManagement = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [showColumnDropdown, setShowColumnDropdown] = useState(false);
  const columnDropdownRef = useRef(null);
  const [visibleColumns, setVisibleColumns] = useState({
    id: true,
    customer: true,
    createdOn: true,
    amount: true,
    paid: true,
    status: true,
    paymentMode: true,
    dueDate: true
  });

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (columnDropdownRef.current && !columnDropdownRef.current.contains(event.target)) {
        setShowColumnDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  const toggleColumn = (column) => {
    setVisibleColumns(prev => ({
      ...prev,
      [column]: !prev[column]
    }));
  };
  
  const [invoices] = useState([
    {
      id: 'INV00025',
      customer: { 
        name: 'Emily Clark', 
        avatar: 'https://lh3.googleusercontent.com/a/ACg8ocJ9lc6fTU7LgxOmZOuP0cZqSTStkcoJ9aBxwnTP_zcxlB7v_rU=s64'
      },
      createdOn: '22 Feb 2025',
      amount: 10000,
      paid: 5000,
      status: 'paid',
      paymentMode: 'Cash',
      dueDate: '04 Mar 2025'
    },
    {
      id: 'INV00024',
      customer: { 
        name: 'John Carter', 
        avatar: 'https://ca.slack-edge.com/T05SC95SRKK-U08UMA5CUAZ-bdea9a43ea03-512'
      },
      createdOn: '07 Feb 2025',
      amount: 25750,
      paid: 10750,
      status: 'refunded',
      paymentMode: 'Check',
      dueDate: '20 Feb 2025'
    },
    {
      id: 'INV00023',
      customer: { 
        name: 'Sophia White', 
        avatar: 'https://ca.slack-edge.com/T05SC95SRKK-U09135WGZQR-b3962af8ba29-48'
      },
      createdOn: '30 Jan 2025',
      amount: 50125,
      paid: 20000,
      status: 'cancelled',
      paymentMode: 'Cash',
      dueDate: '13 Feb 2025'
    },
    {
      id: 'INV00022',
      customer: { 
        name: 'Michael Johnson', 
        avatar: 'https://ca.slack-edge.com/T05SC95SRKK-U08UA1HG1FZ-7279df937044-48'
      },
      createdOn: '17 Jan 2025',
      amount: 75900,
      paid: 50000,
      status: 'partially-paid',
      paymentMode: 'Check',
      dueDate: '30 Jan 2025'
    },
    {
      id: 'INV00021',
      customer: { 
        name: 'Olivia Harris', 
        avatar: 'https://lh3.googleusercontent.com/a/ACg8ocJ9lc6fTU7LgxOmZOuP0cZqSTStkcoJ9aBxwnTP_zcxlB7v_rU=s64'
      },
      createdOn: '04 Jan 2025',
      amount: 99999,
      paid: 80000,
      status: 'overdue',
      paymentMode: 'Check',
      dueDate: '17 Jan 2025'
    }
  ]);

  const stats = [
    { title: 'Total Invoices', value: '$25,000', change: '+5.62%', icon: FileText, bgColor: 'primary' },
    { title: 'Paid Invoices', value: '$18,500', change: '+11.4%', icon: CheckCircle, bgColor: 'success' },
    { title: 'Pending Invoices', value: '$6,500', change: '+8.52%', icon: Clock, bgColor: 'warning' },
    { title: 'Overdue Invoices', value: '$2,000', change: '-7.45%', icon: AlertCircle, bgColor: 'danger' }
  ];

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'paid', label: 'Paid' },
    { id: 'overdue', label: 'Overdue' },
    { id: 'upcoming', label: 'Upcoming' },
    { id: 'cancelled', label: 'Cancelled' },
    { id: 'partially-paid', label: 'Partially Paid' },
    { id: 'unpaid', label: 'Unpaid' },
    { id: 'refunded', label: 'Refunded' },
    { id: 'draft', label: 'Draft' }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      'paid': { class: 'badge bg-success', label: 'Paid' },
      'refunded': { class: 'badge bg-success', label: 'Refunded' },
      'cancelled': { class: 'badge bg-danger', label: 'Cancelled' },
      'partially-paid': { class: 'badge bg-info', label: 'Partially Paid' },
      'overdue': { class: 'badge bg-danger', label: 'Overdue' },
      'unpaid': { class: 'badge bg-warning', label: 'Unpaid' },
      'draft': { class: 'badge bg-secondary', label: 'Draft' }
    };
    const config = statusConfig[status] || statusConfig['draft'];
    return <span className={config.class}>{config.label}</span>;
  };

  const filteredInvoices = activeTab === 'all' 
    ? invoices 
    : invoices.filter(inv => inv.status === activeTab);

  return (
    <>
      <link 
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" 
        rel="stylesheet"
      />

      <div className="min-vh-100 bg-light">
        <div className="container-fluid p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="h3 fw-bold mb-0">Invoices</h1>
            <div className="d-flex gap-2">
              <div className="dropdown">
                <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                  <Download size={16} className="me-2" />Export
                </button>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">Download as PDF</a></li>
                  <li><a className="dropdown-item" href="#">Download as Excel</a></li>
                </ul>
              </div>
              <button className="btn btn-primary">
                <PlusCircle size={16} className="me-2" />New Invoice
              </button>
            </div>
          </div>

          <div className="row g-3 mb-4">
            {stats.map((stat, idx) => {
              const IconComponent = stat.icon;
              return (
                <div key={idx} className="col-12 col-sm-6 col-lg-3">
                  <div className="card border-0 shadow-sm h-100">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <p className="text-muted small mb-1">{stat.title}</p>
                          <h3 className="h4 fw-bold mb-0">{stat.value}</h3>
                        </div>
                        <div className={`rounded-circle bg-${stat.bgColor} bg-opacity-10 p-3`}>
                          <IconComponent size={24} className={`text-${stat.bgColor}`} />
                        </div>
                      </div>
                      <p className={`small mb-0 d-flex align-items-center ${stat.change.startsWith('+') ? 'text-success' : 'text-danger'}`}>
                        {stat.change.startsWith('+') ? <TrendingUp size={14} className="me-1" /> : <TrendingDown size={14} className="me-1" />}
                        {stat.change} from last month
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-0">
              <ul className="nav nav-tabs card-header-tabs border-0">
                {tabs.map(tab => (
                  <li key={tab.id} className="nav-item">
                    <button
                      className={`nav-link ${activeTab === tab.id ? 'active' : ''}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-body border-bottom">
              <div className="row g-3 align-items-center">
                <div className="col-12 col-md-6">
                  <div className="input-group">
                    <span className="input-group-text bg-white">
                      <Search size={18} />
                    </span>
                    <input
                      type="text"
                      className="form-control border-start-0"
                      placeholder="Search invoices..."
                    />
                  </div>
                </div>
                <div className="col-12 col-md-6">
                  <div className="d-flex gap-2 justify-content-md-end flex-wrap">
                    <button className="btn btn-outline-secondary">
                      <Filter size={16} className="me-2" />Filter
                    </button>
                    <div className="dropdown">
                      <button className="btn btn-outline-secondary dropdown-toggle d-flex align-items-center" type="button" data-bs-toggle="dropdown">
                        <SortDesc size={16} className="me-2" />Sort By : <span className="ms-1">Latest</span>
                      </button>
                      <ul className="dropdown-menu dropdown-menu-end">
                        <li><a className="dropdown-item" href="#">Latest</a></li>
                        <li><a className="dropdown-item" href="#">Oldest</a></li>
                      </ul>
                    </div>
                    <div className="dropdown" ref={columnDropdownRef}>
                      <button 
                        className="btn btn-outline-secondary d-flex align-items-center" 
                        type="button"
                        onClick={() => setShowColumnDropdown(!showColumnDropdown)}
                      >
                        <Grid3x3 size={16} className="me-2" />
                        Column
                        <ChevronDown size={16} className="ms-1" />
                      </button>
                      {showColumnDropdown && (
                        <ul className="dropdown-menu dropdown-menu-end show p-2" style={{minWidth: '220px'}}>
                          {Object.keys(visibleColumns).map((col) => {
                            const columnLabels = {
                              id: 'ID',
                              customer: 'Customer',
                              createdOn: 'Created On',
                              amount: 'Amount',
                              paid: 'Paid',
                              status: 'Status',
                              paymentMode: 'Payment Mode',
                              dueDate: 'Due Date'
                            };
                            
                            return (
                              <li key={col} className="px-2 py-1">
                                <div 
                                  className="form-check d-flex align-items-center" 
                                  style={{cursor: 'pointer'}}
                                  onClick={() => toggleColumn(col)}
                                >
                                  <GripVertical size={16} className="text-muted me-2" />
                                  <input 
                                    className="form-check-input me-2" 
                                    type="checkbox" 
                                    checked={visibleColumns[col]}
                                    onChange={() => {}}
                                    id={`col-${col}`}
                                    style={{cursor: 'pointer'}}
                                  />
                                  <label className="form-check-label" htmlFor={`col-${col}`} style={{cursor: 'pointer', userSelect: 'none'}}>
                                    {columnLabels[col]}
                                  </label>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="ps-4">
                        <input className="form-check-input" type="checkbox" />
                      </th>
                      {visibleColumns.id && <th>ID</th>}
                      {visibleColumns.customer && <th>Customer</th>}
                      {visibleColumns.createdOn && <th>Created On</th>}
                      {visibleColumns.amount && <th>Amount</th>}
                      {visibleColumns.paid && <th>Paid</th>}
                      {visibleColumns.status && <th>Status</th>}
                      {visibleColumns.paymentMode && <th>Payment Mode</th>}
                      {visibleColumns.dueDate && <th>Due Date</th>}
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInvoices.map((invoice) => (
                      <tr key={invoice.id}>
                        <td className="ps-4">
                          <input className="form-check-input" type="checkbox" />
                        </td>
                        {visibleColumns.id && (
                          <td>
                            <a href="#" className="text-decoration-none fw-semibold">
                              {invoice.id}
                            </a>
                          </td>
                        )}
                        {visibleColumns.customer && (
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <img 
                                src={invoice.customer.avatar} 
                                alt={invoice.customer.name}
                                className="rounded-circle"
                                width="32"
                                height="32"
                                onError={(e) => {
                                  e.target.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(invoice.customer.name);
                                }}
                              />
                              <span className="fw-medium">{invoice.customer.name}</span>
                            </div>
                          </td>
                        )}
                        {visibleColumns.createdOn && <td className="text-muted">{invoice.createdOn}</td>}
                        {visibleColumns.amount && <td className="fw-semibold">${invoice.amount.toLocaleString()}</td>}
                        {visibleColumns.paid && <td className="text-muted">${invoice.paid.toLocaleString()}</td>}
                        {visibleColumns.status && <td>{getStatusBadge(invoice.status)}</td>}
                        {visibleColumns.paymentMode && <td className="text-muted">{invoice.paymentMode}</td>}
                        {visibleColumns.dueDate && <td className="text-muted">{invoice.dueDate}</td>}
                        <td>
                          <div className="dropdown">
                            <button className="btn btn-sm btn-light" type="button" data-bs-toggle="dropdown">
                              <MoreVertical size={16} />
                            </button>
                            <ul className="dropdown-menu dropdown-menu-end">
                              <li>
                                <a className="dropdown-item d-flex align-items-center" href="#">
                                  <Pencil size={14} className="me-2" />Edit
                                </a>
                              </li>
                              <li>
                                <a className="dropdown-item d-flex align-items-center" href="#">
                                  <Trash2 size={14} className="me-2" />Delete
                                </a>
                              </li>
                              <li><hr className="dropdown-divider" /></li>
                              <li>
                                <a className="dropdown-item d-flex align-items-center" href="#">
                                  <Send size={14} className="me-2" />Resend
                                </a>
                              </li>
                              <li>
                                <a className="dropdown-item d-flex align-items-center" href="#">
                                  <FileDown size={14} className="me-2" />Download PDF
                                </a>
                              </li>
                              <li>
                                <a className="dropdown-item d-flex align-items-center" href="#">
                                  <RotateCw size={14} className="me-2" />Convert to Sales Return
                                </a>
                              </li>
                              <li>
                                <a className="dropdown-item d-flex align-items-center" href="#">
                                  <Copy size={14} className="me-2" />Clone as Invoice
                                </a>
                              </li>
                            </ul>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center mt-4 text-muted small">
            <p className="mb-0">© 2025 MMT, All Rights Reserved</p>
            <p className="mb-0">Version: 1.3.8</p>
          </div>
        </div>
      </div>

      <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    </>
  );
};

export default InvoiceManagement;