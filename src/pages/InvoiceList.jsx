import React, { useState, useEffect, useRef } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import emailjs from '@emailjs/browser';
import { fetchInvoices, deleteInvoice as deleteInvoiceApi, recordPayment } from '../services/api';
import { hasPermission } from '../utils/permissions';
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
  ChevronDown,
  Calendar,
  CreditCard,
  MessageSquare,
  DollarSign
} from 'lucide-react';
import RecordPaymentModal from '../components/RecordPaymentModal';

const InvoiceList = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [showColumnDropdown, setShowColumnDropdown] = useState(false);
  const columnDropdownRef = useRef(null);
  const columnButtonRef = useRef(null);
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, right: 0 });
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

  const [invoices, setInvoices] = useState([]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  useEffect(() => {
    loadInvoices();

    const handleStorageChange = () => {
      loadInvoices();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('focus', loadInvoices);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('focus', loadInvoices);
    };
  }, []);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchInvoicesData();
  }, []);

  const fetchInvoicesData = async () => {
    setLoading(true);
    try {
      const { data } = await fetchInvoices();
      // Map API response to component state if needed, or use directly
      // Backend returns: { _id, invoiceNumber, customer: { name, email }, totalAmount, status, ... }
      // Frontend expects: { id, customer: { name, email }, amount, status, ... }

      const mappedInvoices = data.map(inv => {
        const invDate = inv.invoiceDate ? new Date(inv.invoiceDate) : null;
        const duDate = inv.dueDate ? new Date(inv.dueDate) : null;

        return {
          ...inv,
          id: inv.id,
          invoiceNumber: inv.invoiceNumber || `INV-${inv.id}`,
          amount: parseFloat(inv.totalAmount) || 0,
          customer: inv.customerSnapshot || { name: 'Unknown Customer', email: '' },
          createdOn: invDate && !isNaN(invDate) ? invDate.toLocaleDateString('en-GB') : 'N/A',
          dueDate: duDate && !isNaN(duDate) ? duDate.toLocaleDateString('en-GB') : '-',
          paid: parseFloat(inv.amountPaid) || 0
        };
      });
      setInvoices(mappedInvoices);
    } catch (err) {
      console.error("Error fetching invoices:", err);
      // Fallback to local storage if API fails or for offline support? 
      // For now, let's stick to API-first.
      const storedInvoices = localStorage.getItem('invoices');
      if (storedInvoices) {
        setInvoices(JSON.parse(storedInvoices));
      }
    } finally {
      setLoading(false);
    }
  };

  const loadInvoices = fetchInvoicesData; // Alias for internal use

  const deleteInvoice = async (invoiceId) => {
    if (confirm('Are you sure you want to delete this invoice?')) {
      try {
        // Need the database ID (_id) for deletion, not the invoiceNumber
        const invoiceToDelete = invoices.find(inv => inv.id === invoiceId);
        const dbId = invoiceToDelete._id || invoiceToDelete.id; // Fallback

        await deleteInvoiceApi(dbId);
        setInvoices(invoices.filter(inv => inv.id !== invoiceId));
      } catch (err) {
        console.error("Error deleting invoice:", err);
        alert("Failed to delete invoice");
      }
    }
  };

  const cloneInvoice = async (invoiceId) => {
    const invoiceToClone = invoices.find(inv => inv.id === invoiceId);
    if (invoiceToClone) {
      // In a real app, we might call an API to clone. 
      // For now, we'll just redirect to create with a query param?
      // Or create a new one via API. 
      // Let's keep it client-side for now or implement a clone API later.
      alert("Clone functionality to be implemented with backend");
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (columnDropdownRef.current && !columnDropdownRef.current.contains(event.target) &&
        columnButtonRef.current && !columnButtonRef.current.contains(event.target)) {
        setShowColumnDropdown(false);
      }

      const isDropdownButton = event.target.closest('button');
      const isDropdownMenu = event.target.closest('.dropdown-menu');

      if (!isDropdownButton && !isDropdownMenu) {
        setOpenDropdownId(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSavePayment = async (data) => {
    try {
      await recordPayment({
        invoiceId: selectedInvoice.dbId || selectedInvoice._id || selectedInvoice.id,
        amount: data.amount,
        paymentDate: data.date,
        paymentMethod: data.method,
        note: data.notes,
        reference: data.reference,
        bankAccountId: data.bankAccountId
      });

      alert('Payment recorded successfully!');
      setShowPaymentModal(false);
      fetchInvoicesData();
    } catch (err) {
      console.error('Error recording payment:', err);
      throw new Error(err.response?.data?.message || 'Failed to record payment');
    }
  };

  const toggleColumn = (column) => {
    setVisibleColumns(prev => ({
      ...prev,
      [column]: !prev[column]
    }));
  };

  const handleColumnButtonClick = () => {
    if (columnButtonRef.current) {
      const rect = columnButtonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY + 5,
        right: window.innerWidth - rect.right
      });
    }
    setShowColumnDropdown(!showColumnDropdown);
  };



  const sendInvoiceByEmail = (invoice) => {
    let customerEmail = invoice.customer?.email || '';

    if (!customerEmail.trim()) {
      customerEmail = prompt("Please enter customer's email address (required):", "mmt.ranaabuhurairah@gmail.com");

      if (!customerEmail || customerEmail.trim() === '' || !customerEmail.includes('@')) {
        alert("Please enter a valid email address!");
        return;
      }
    }

    alert("Generating PDF and sending email... Please wait.");

    // 1. Generate PDF
    const doc = new jsPDF();

    // Minimalist Monochrome PDF Header
    doc.setFontSize(22);
    doc.setTextColor(0, 0, 0);
    doc.text('INVOICE', 14, 25);

    doc.setFontSize(10);
    doc.text('Mighty Media Tech', 14, 35);
    doc.text(`Invoice ID: ${invoice.id}`, 150, 35);
    doc.text(`Date: ${invoice.createdOn}`, 150, 41);

    // Items Table
    if (invoice.items && invoice.items.length > 0) {
      autoTable(doc, {
        startY: 50,
        head: [['Product', 'Qty', 'Rate', 'Amount']],
        body: invoice.items.map(item => [
          item.product,
          item.quantity,
          `$${item.rate}`,
          `$${item.amount?.toFixed(2)}`
        ]),
        headStyles: { fillColor: [0, 0, 0] },
        styles: { fontSize: 9 }
      });
    }

    // Convert to Base64
    const pdfBase64 = doc.output('datauristring');

    // 2. Send via EmailJS
    const templateParams = {
      to_email: customerEmail,
      customer_name: invoice.customer?.name || 'Valued Customer',
      invoice_number: invoice.id || 'N/A',
      invoice_date: invoice.createdOn || 'N/A',
      status: invoice.status?.toUpperCase() || 'DRAFT',
      due_date: invoice.dueDate || 'N/A',
      total_amount: `$${invoice.amount?.toLocaleString() || '0.00'}`,
      subtotal: `$${invoice.amount?.toLocaleString() || '0.00'}`, // Fallback for simple template
      bank_details: invoice.bankAccount || 'Please contact for payment details.',
      content: pdfBase64 // This matches the attachment parameter in EmailJS
    };

    emailjs.send(
      'service_gag1ctb',
      'template_yrqpb8e',
      templateParams,
      '0gbdurGip-DiD6r3t'
    )
      .then((response) => {
        console.log('SUCCESS!', response);
        alert(`Invoice sent successfully to ${customerEmail} with PDF attachment!`);
      })
      .catch((error) => {
        console.error('EmailJS Error:', error);
        alert('Failed to send email. Please check your EmailJS configuration.');
      });
  };


  const downloadInvoicePDF = (invoice) => {
    const doc = new jsPDF();

    // Title
    doc.setFontSize(18);
    doc.text('INVOICE', 14, 20);

    // Invoice Info
    doc.setFontSize(11);
    doc.text(`Invoice ID: ${invoice?.id ?? '-'}`, 14, 30);
    doc.text(`Customer: ${invoice?.customer?.name ?? '-'}`, 14, 38);
    doc.text(`Created On: ${invoice?.createdOn ?? '-'}`, 14, 46);
    doc.text(`Status: ${invoice?.status ?? '-'}`, 14, 54);
    doc.text(`Payment Mode: ${invoice?.paymentMode ?? '-'}`, 14, 62);

    // Amount Summary
    doc.text(`Total Amount: $${invoice?.amount ?? 0}`, 14, 74);
    doc.text(`Paid Amount: $${invoice?.paid ?? 0}`, 14, 82);

    // Items Table
    if (Array.isArray(invoice?.items) && invoice.items.length > 0) {
      autoTable(doc, {
        startY: 95,
        head: [['Product', 'Qty', 'Rate', 'Tax %', 'Amount']],
        body: invoice.items.map(item => [
          item?.product ?? '-',
          item?.quantity ?? 0,
          `$${item?.rate ?? 0}`,
          `${item?.tax ?? 0}%`,
          `$${(item?.amount ?? 0).toFixed(2)}`
        ]),
      });
    }

    // Footer
    doc.text(
      'Thank you for your business!',
      14,
      doc.internal.pageSize.height - 20
    );

    // Download
    doc.save(`${invoice?.id ?? 'invoice'}.pdf`);
  };



  const calculateStats = () => {
    const totalAmount = invoices.reduce((sum, inv) => sum + (parseFloat(inv.amount) || 0), 0);
    const paidAmount = invoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + (parseFloat(inv.amount) || 0), 0);
    const pendingAmount = invoices.filter(inv => inv.status === 'unpaid').reduce((sum, inv) => sum + (parseFloat(inv.amount) || 0), 0);
    const overdueAmount = invoices.filter(inv => inv.status === 'overdue').reduce((sum, inv) => sum + (parseFloat(inv.amount) || 0), 0);

    return {
      total: totalAmount,
      paid: paidAmount,
      pending: pendingAmount,
      overdue: overdueAmount
    };
  };

  const stats = calculateStats();

  const statsDisplay = [
    { title: 'Total Invoices', value: `$${stats.total.toLocaleString()}`, change: '+5.62%', icon: FileText, bgColor: 'primary' },
    { title: 'Paid Invoices', value: `$${stats.paid.toLocaleString()}`, change: '+11.4%', icon: CheckCircle, bgColor: 'success' },
    { title: 'Pending Invoices', value: `$${stats.pending.toLocaleString()}`, change: '+8.52%', icon: Clock, bgColor: 'warning' },
    { title: 'Overdue Invoices', value: `$${stats.overdue.toLocaleString()}`, change: '-7.45%', icon: AlertCircle, bgColor: 'danger' }
  ];

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'paid', label: 'Paid' },
    { id: 'overdue', label: 'Overdue' },
    { id: 'unpaid', label: 'Unpaid' },
    { id: 'cancelled', label: 'Cancelled' },
    { id: 'partially-paid', label: 'Partially Paid' },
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
              {hasPermission('invoices', 'read') && (
                <div className="dropdown">
                  <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                    <Download size={16} className="me-2" />Export
                  </button>
                  <ul className="dropdown-menu">
                    <li><a className="dropdown-item" href="#">Download as PDF</a></li>
                    <li><a className="dropdown-item" href="#">Download as Excel</a></li>
                  </ul>
                </div>
              )}
              {hasPermission('invoices', 'create') && (
                <button
                  className="btn btn-primary"
                  onClick={() => window.location.href = "/invoices/templates"}
                >
                  <PlusCircle size={16} className="me-2" />
                  New Invoice
                </button>
              )}
            </div>
          </div>

          <div className="row g-3 mb-4">
            {statsDisplay.map((stat, idx) => {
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
                    <button
                      ref={columnButtonRef}
                      className="btn btn-outline-secondary d-flex align-items-center"
                      type="button"
                      onClick={handleColumnButtonClick}
                    >
                      <Grid3x3 size={16} className="me-2" />
                      Column
                      <ChevronDown size={16} className="ms-1" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                {filteredInvoices.length === 0 ? (
                  <div className="text-center py-5">
                    <FileText size={48} className="text-muted mb-3" />
                    <h5 className="text-muted">No invoices found</h5>
                    <p className="text-muted">Create your first invoice to get started</p>
                  </div>
                ) : (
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
                        <th>Billed By (Business)</th>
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
                                {invoice.invoiceNumber}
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
                          {visibleColumns.amount && <td className="fw-semibold">${(invoice.amount || 0).toLocaleString()}</td>}
                          {visibleColumns.paid && <td className="text-muted">${(invoice.paid || 0).toLocaleString()}</td>}
                          {visibleColumns.status && <td>{getStatusBadge(invoice.status)}</td>}
                          {visibleColumns.paymentMode && <td className="text-muted">{invoice.paymentMode}</td>}
                          {visibleColumns.dueDate && <td className="text-muted">{invoice.dueDate || '-'}</td>}
                          <td>
                            <span className="badge bg-light text-dark border-0 shadow-none px-2 py-1" style={{ fontSize: '0.7rem', fontWeight: 500 }}>
                              {invoice.billedBy || 'N/A'}
                            </span>
                          </td>
                          <td>
                            <div className="position-relative">
                              <button
                                className="btn btn-sm btn-light"
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenDropdownId(openDropdownId === invoice.id ? null : invoice.id);
                                }}
                              >
                                <MoreVertical size={16} />
                              </button>
                              {openDropdownId === invoice.id && (
                                <ul className="dropdown-menu dropdown-menu-end show" style={{ position: 'absolute', right: 0, top: '100%', zIndex: 1050 }}>
                                  {hasPermission('invoices', 'update') && (
                                    <li>
                                      <button
                                        className="dropdown-item d-flex align-items-center"
                                        onClick={() => {
                                          window.location.href = `/invoices/create?id=${invoice.id}`;

                                        }}
                                      >
                                        <Pencil size={14} className="me-2" />Edit
                                      </button>
                                    </li>
                                  )}
                                  {hasPermission('invoices', 'delete') && (
                                    <li>
                                      <button
                                        className="dropdown-item d-flex align-items-center"
                                        onClick={() => {
                                          deleteInvoice(invoice.id);
                                          setOpenDropdownId(null);
                                        }}
                                      >
                                        <Trash2 size={14} className="me-2" />Delete
                                      </button>
                                    </li>
                                  )}
                                  <li><hr className="dropdown-divider" /></li>
                                  <li>
                                    <a
                                      href={`/invoices/view?id=${invoice.id}`}
                                      className="dropdown-item d-flex align-items-center"
                                      onClick={(e) => {
                                        e.preventDefault();
                                        window.location.href = `/invoices/view?id=${invoice.id}`;
                                        setOpenDropdownId(null);
                                      }}
                                    >
                                      <Send size={14} className="me-2" /> View
                                    </a>
                                  </li>

                                  {hasPermission('invoices', 'read') && (
                                    <li>
                                      <a className="dropdown-item d-flex align-items-center"
                                        onClick={() => downloadInvoicePDF(invoice)}>
                                        <FileDown size={14} className="me-2" />
                                        Download PDF
                                      </a>
                                    </li>
                                  )}
                                  {hasPermission('send_invoice', 'read') && (
                                    <li>
                                      <a
                                        className="dropdown-item d-flex align-items-center"
                                        onClick={() => sendInvoiceByEmail(invoice)}
                                      >
                                        <Send size={14} className="me-2" />
                                        Send on Email

                                      </a>
                                    </li>
                                  )}
                                  {invoice.status !== 'paid' && hasPermission('record_payment', 'read') && (
                                    <li>
                                      <button
                                        className="dropdown-item d-flex align-items-center text-primary"
                                        onClick={() => {
                                          setSelectedInvoice(invoice);
                                          setShowPaymentModal(true);
                                          setOpenDropdownId(null);
                                        }}
                                      >
                                        <DollarSign size={14} className="me-2" />
                                        Record Payment
                                      </button>
                                    </li>
                                  )}
                                  {hasPermission('invoices', 'create') && (
                                    <li>
                                      <button
                                        className="dropdown-item d-flex align-items-center"
                                        onClick={() => cloneInvoice(invoice.id)}
                                      >
                                        <Copy size={14} className="me-2" />Clone as Invoice
                                      </button>
                                    </li>
                                  )}
                                </ul>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center mt-4 text-muted small">
            <p className="mb-0">© 2025 MMT, All Rights Reserved</p>
            <p className="mb-0">Version: 1.4.0</p>
          </div>
        </div>
      </div>

      {showColumnDropdown && (
        <ul
          ref={columnDropdownRef}
          className="dropdown-menu show p-2"
          style={{
            // position: 'fixed',
            top: `${dropdownPosition.top}px`,
            right: `${dropdownPosition.right}px`,
            minWidth: '220px',
            maxHeight: '300px',
            overflowY: 'auto',
            zIndex: 9999,
            boxShadow: '0 0.5rem 1rem rgba(0,0,0,0.15)'
          }}
        >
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
                  style={{ cursor: 'pointer' }}
                  onClick={() => toggleColumn(col)}
                >
                  <GripVertical size={16} className="text-muted me-2" />
                  <input
                    className="form-check-input me-2"
                    type="checkbox"
                    checked={visibleColumns[col]}
                    onChange={() => { }}
                    id={`col-${col}`}
                    style={{ cursor: 'pointer' }}
                  />
                  <label className="form-check-label" htmlFor={`col-${col}`} style={{ cursor: 'pointer', userSelect: 'none' }}>
                    {columnLabels[col]}
                  </label>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>

      <RecordPaymentModal
        invoice={selectedInvoice}
        show={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onSave={handleSavePayment}
      />
    </>
  );
};

export default InvoiceList;