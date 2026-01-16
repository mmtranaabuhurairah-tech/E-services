import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Download, 
  Send, 
  Printer, 
  Mail,
  Phone,
  MapPin,
  Calendar,
  CreditCard,
  Edit,
  DollarSign,
  Percent,
  FileText,
  User
} from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const InvoiceView = () => {
  const [invoice, setInvoice] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    const loadInvoice = () => {
      try {
        // Get invoice ID from URL
        const urlParams = new URLSearchParams(window.location.search);
        const invoiceId = urlParams.get('id');
        
        if (!invoiceId) {
          console.error('No invoice ID provided');
          setIsLoading(false);
          return;
        }

        const storedInvoices = localStorage.getItem('invoices');
        if (storedInvoices) {
          const invoices = JSON.parse(storedInvoices);
          const foundInvoice = invoices.find(inv => inv.id === invoiceId);
          
          if (foundInvoice) {
            // Format dates properly
            const formattedInvoice = {
              ...foundInvoice,
              // Ensure items array exists
              items: foundInvoice.items || [],
              // Ensure additionalCharges array exists
              additionalCharges: foundInvoice.additionalCharges || [],
              // Ensure notes and terms exist
              notes: foundInvoice.notes || '',
              terms: foundInvoice.terms || '',
              // Calculate totals if not present
              subtotal: foundInvoice.subtotal || foundInvoice.items?.reduce((sum, item) => sum + (item.amount || 0), 0) || 0,
              taxTotal: foundInvoice.taxTotal || foundInvoice.items?.reduce((sum, item) => sum + ((item.amount * (item.tax || 0)) / 100), 0) || 0,
              discountTotal: foundInvoice.discountTotal || 0
            };
            
            setInvoice(formattedInvoice);
          } else {
            console.error('Invoice not found:', invoiceId);
          }
        }
      } catch (error) {
        console.error('Error loading invoice:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadInvoice();
  }, []);

  const downloadInvoicePDF = () => {
    if (!invoice) return;

    const doc = new jsPDF();
    
    // Add watermark
    doc.setFillColor(240, 240, 240);
    doc.rect(0, 0, doc.internal.pageSize.width, doc.internal.pageSize.height, 'F');
    
    // Company Header
    doc.setFontSize(24);
    doc.setTextColor(0, 102, 204);
    doc.text('INVOICE', 14, 25);
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    
    // Left column - Company Info
    doc.text('Mighty Media Tech', 14, 40);
    doc.text('123 Business Street', 14, 46);
    doc.text('City, State 12345', 14, 52);
    doc.text('contact@mmt.com | +1 234 567 890', 14, 58);
    
    // Right column - Invoice Info
    doc.text(`Invoice No: ${invoice.id}`, 150, 40);
    doc.text(`Date: ${invoice.createdOn}`, 150, 46);
    doc.text(`Due Date: ${invoice.dueDate || 'N/A'}`, 150, 52);
    doc.text(`Status: ${invoice.status.toUpperCase()}`, 150, 58);
    
    // Customer Info
    doc.setFontSize(12);
    doc.text('Bill To:', 14, 70);
    doc.setFontSize(10);
    doc.text(invoice.customer.name, 14, 76);
    doc.text(invoice.customer.email || 'customer@email.com', 14, 82);
    doc.text(invoice.customer.phone || '+1 234 567 890', 14, 88);
    
    // Items Table
    if (invoice.items && invoice.items.length > 0) {
      const tableData = invoice.items.map(item => [
        item.product,
        item.quantity.toString(),
        item.unit || 'Pcs',
        `$${item.rate.toFixed(2)}`,
        `${item.tax}%`,
        `$${item.amount.toFixed(2)}`
      ]);
      
      autoTable(doc, {
        startY: 100,
        head: [['Product', 'Qty', 'Unit', 'Rate', 'Tax %', 'Amount']],
        body: tableData,
        headStyles: { fillColor: [0, 102, 204] },
        styles: { fontSize: 9 },
        columnStyles: {
          0: { cellWidth: 70 },
          1: { cellWidth: 20 },
          2: { cellWidth: 30 },
          3: { cellWidth: 30 },
          4: { cellWidth: 30 },
          5: { cellWidth: 30 }
        }
      });
    }
    
    // Get final Y position after table
    const finalY = doc.lastAutoTable.finalY || 130;
    
    // Summary Section
    doc.setFontSize(11);
    
    // Subtotal
    doc.text('Subtotal:', 130, finalY + 10);
    doc.text(`$${invoice.subtotal.toFixed(2)}`, 180, finalY + 10, { align: 'right' });
    
    // Tax
    if (invoice.taxTotal > 0) {
      doc.text('Tax:', 130, finalY + 17);
      doc.text(`$${invoice.taxTotal.toFixed(2)}`, 180, finalY + 17, { align: 'right' });
    }
    
    // Discount
    if (invoice.discountTotal > 0) {
      doc.text('Discount:', 130, finalY + 24);
      doc.text(`-$${invoice.discountTotal.toFixed(2)}`, 180, finalY + 24, { align: 'right' });
    }
    
    // Total
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text('Total:', 130, finalY + 35);
    doc.text(`$${invoice.amount.toFixed(2)}`, 180, finalY + 35, { align: 'right' });
    
    // Paid Amount
    if (invoice.paid > 0) {
      doc.setFont(undefined, 'normal');
      doc.setTextColor(0, 128, 0);
      doc.text('Paid:', 130, finalY + 42);
      doc.text(`$${invoice.paid.toFixed(2)}`, 180, finalY + 42, { align: 'right' });
      
      // Balance Due
      const balanceDue = invoice.amount - invoice.paid;
      if (balanceDue > 0) {
        doc.setTextColor(220, 53, 69);
        doc.text('Balance Due:', 130, finalY + 49);
        doc.text(`$${balanceDue.toFixed(2)}`, 180, finalY + 49, { align: 'right' });
      }
    }
    
    // Notes
    if (invoice.notes) {
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);
      doc.text('Notes:', 14, finalY + 60);
      doc.setFontSize(9);
      const splitNotes = doc.splitTextToSize(invoice.notes, 180);
      doc.text(splitNotes, 14, finalY + 66);
    }
    
    // Footer
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text('Thank you for your business!', 14, doc.internal.pageSize.height - 20);
    doc.text('Mighty Media Tech | www.mightymediatech.com', 14, doc.internal.pageSize.height - 15);
    
    doc.save(`${invoice.id}_invoice.pdf`);
  };


useEffect(() => {
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get('id');
  console.log("Viewing Invoice ID:", id);
}, []);





  const getStatusBadge = (status) => {
    const statusConfig = {
      'paid': { class: 'badge bg-success', label: 'Paid', icon: '✓' },
      'refunded': { class: 'badge bg-info', label: 'Refunded', icon: '↺' },
      'cancelled': { class: 'badge bg-danger', label: 'Cancelled', icon: '✕' },
      'partially-paid': { class: 'badge bg-primary', label: 'Partially Paid', icon: '⭕' },
      'overdue': { class: 'badge bg-danger', label: 'Overdue', icon: '⚠' },
      'unpaid': { class: 'badge bg-warning', label: 'Unpaid', icon: '⏰' },
      'draft': { class: 'badge bg-secondary', label: 'Draft', icon: '📝' }
    };
    const config = statusConfig[status] || statusConfig['draft'];
    return (
      <span className={config.class}>
        {config.icon} {config.label}
      </span>
    );
  };

  const calculateItemTotals = () => {
    if (!invoice?.items) return { subtotal: 0, tax: 0, discount: 0 };
    
    const subtotal = invoice.items.reduce((sum, item) => sum + (item.amount || 0), 0);
    const tax = invoice.items.reduce((sum, item) => sum + ((item.amount * (item.tax || 0)) / 100), 0);
    const discount = invoice.items.reduce((sum, item) => sum + ((item.rate * item.quantity * (item.discount || 0)) / 100), 0);
    
    return { subtotal, tax, discount };
  };

  const handlePrint = () => {
    const printContent = document.getElementById('printable-invoice');
    const originalContent = document.body.innerHTML;
    
    document.body.innerHTML = printContent.innerHTML;
    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload();
  };

  if (isLoading) {
    return (
      <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" style={{ width: '3rem', height: '3rem' }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading invoice details...</p>
        </div>
      </div>
    );
  }

  if (!invoice) {
    return (
      <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
        <div className="text-center">
          <FileText size={48} className="text-muted mb-3" />
          <h4 className="mb-2">Invoice Not Found</h4>
          <p className="text-muted mb-4">The invoice you're looking for doesn't exist.</p>
          <button 
            className="btn btn-primary"
            onClick={() => window.location.href = '/invoices/list'}
          >
            Back to Invoices
          </button>
        </div>
      </div>
    );
  }

  const totals = calculateItemTotals();
  const balanceDue = invoice.amount - invoice.paid;

  return (
    <>
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />

      <div className="min-vh-100 bg-light">
        <div className="container-fluid p-4">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="d-flex align-items-center gap-3">
              <button 
                className="btn btn-outline-secondary"
                onClick={() => window.location.href = '/invoices/list'}
              >
                <ArrowLeft size={18} />
              </button>
              <div>
                <h1 className="h3 fw-bold mb-0">Invoice Details</h1>
                <p className="text-muted mb-0 small">
                  Invoice: <span className="fw-semibold">{invoice.id}</span> | 
                  Customer: <span className="fw-semibold">{invoice.customer.name}</span>
                </p>
              </div>
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-secondary" onClick={handlePrint}>
                <Printer size={16} className="me-2" />Print
              </button>
              <button className="btn btn-outline-primary" onClick={downloadInvoicePDF}>
                <Download size={16} className="me-2" />Download PDF
              </button>
              <button 
                className="btn btn-primary"
                onClick={() => window.location.href = `/invoices/create?id=${invoice.id}`}
              >
                <Edit size={16} className="me-2" />Edit Invoice
              </button>
            </div>
          </div>

          <div className="row">
            {/* Main Content - Left Column */}
            <div className="col-lg-8">
              {/* Invoice Preview Card */}
              <div className="card border-0 shadow-sm mb-4" id="printable-invoice">
                <div className="card-body p-4 p-md-5">
                  {/* Invoice Header */}
                  <div className="d-flex justify-content-between align-items-start border-bottom pb-4 mb-4">
                    <div>
                      <div className="d-flex align-items-center gap-3 mb-3">
                        <img
                          src="https://mightymediatech.com/assets/mmt-favicon-01-e1717150448802.png"
                          alt="Company Logo"
                          style={{ width: '60px', height: 'auto' }}
                        />
                        <div>
                          <h2 className="h4 fw-bold mb-0">Mighty Media Tech</h2>
                          <p className="text-muted small mb-0">Professional Invoice Management</p>
                        </div>
                      </div>
                      
                      <div className="mt-3">
                        <div className="d-flex align-items-center gap-2 mb-1">
                          <MapPin size={14} className="text-muted" />
                          <span className="small">123 Business Street, City, State 12345</span>
                        </div>
                        <div className="d-flex align-items-center gap-2 mb-1">
                          <Phone size={14} className="text-muted" />
                          <span className="small">+1 234 567 890</span>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                          <Mail size={14} className="text-muted" />
                          <span className="small">contact@mmt.com</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-end">
                      <h1 className="h2 fw-bold text-primary mb-3">INVOICE</h1>
                      <div className="mb-2">
                        <span className="text-muted small">Invoice No:</span>
                        <p className="fw-bold mb-0">{invoice.id}</p>
                      </div>
                      <div className="mb-2">
                        <span className="text-muted small">Date Issued:</span>
                        <p className="mb-0">{invoice.createdOn}</p>
                      </div>
                      {invoice.dueDate && (
                        <div className="mb-2">
                          <span className="text-muted small">Due Date:</span>
                          <p className="mb-0 fw-semibold">{invoice.dueDate}</p>
                        </div>
                      )}
                      <div className="mt-3">
                        {getStatusBadge(invoice.status)}
                      </div>
                    </div>
                  </div>

                  {/* Customer & Payment Info */}
                  <div className="row mb-4">
                    <div className="col-md-6">
                      <h6 className="fw-bold mb-3 d-flex align-items-center gap-2">
                        <User size={16} /> Bill To:
                      </h6>
                      <div className="bg-light rounded p-3">
                        <div className="d-flex align-items-start gap-3 mb-2">
                          <img
                            src={invoice.customer.avatar}
                            alt={invoice.customer.name}
                            className="rounded-circle"
                            width="48"
                            height="48"
                            onError={(e) => {
                              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(invoice.customer.name)}&background=0D8ABC&color=fff`;
                            }}
                          />
                          <div>
                            <p className="fw-bold mb-1">{invoice.customer.name}</p>
                            <p className="text-muted small mb-1">Customer</p>
                          </div>
                        </div>
                        <div className="small text-muted">
                          <div className="d-flex align-items-center gap-2 mb-1">
                            <Mail size={12} />
                            <span>{invoice.customer.email || 'customer@email.com'}</span>
                          </div>
                          <div className="d-flex align-items-center gap-2">
                            <Phone size={12} />
                            <span>{invoice.customer.phone || '+1 234 567 890'}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <h6 className="fw-bold mb-3 d-flex align-items-center gap-2">
                        <CreditCard size={16} /> Payment Details:
                      </h6>
                      <div className="bg-light rounded p-3">
                        <div className="d-flex justify-content-between mb-2">
                          <span className="text-muted small">Payment Mode:</span>
                          <span className="fw-semibold">{invoice.paymentMode}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                          <span className="text-muted small">Currency:</span>
                          <span className="fw-semibold">{invoice.currency || 'USD'}</span>
                        </div>
                        {invoice.referenceNumber && (
                          <div className="d-flex justify-content-between">
                            <span className="text-muted small">Reference No:</span>
                            <span className="fw-semibold">{invoice.referenceNumber}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Items Table */}
                  <div className="table-responsive mb-4">
                    <table className="table table-bordered">
                      <thead className="table-dark">
                        <tr>
                          <th style={{ width: '40%' }}>Product / Service</th>
                          <th className="text-center" style={{ width: '10%' }}>Qty</th>
                          <th className="text-center" style={{ width: '10%' }}>Unit</th>
                          <th className="text-end" style={{ width: '15%' }}>Rate</th>
                          <th className="text-end" style={{ width: '10%' }}>Tax %</th>
                          <th className="text-end" style={{ width: '15%' }}>Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {invoice.items && invoice.items.length > 0 ? (
                          invoice.items.map((item, index) => (
                            <tr key={index}>
                              <td>
                                <div>
                                  <p className="fw-semibold mb-1">{item.product}</p>
                                  {item.description && (
                                    <p className="text-muted small mb-0">{item.description}</p>
                                  )}
                                </div>
                              </td>
                              <td className="text-center">{item.quantity}</td>
                              <td className="text-center">{item.unit || 'Pcs'}</td>
                              <td className="text-end">${item.rate.toFixed(2)}</td>
                              <td className="text-end">{item.tax || 0}%</td>
                              <td className="text-end fw-semibold">${item.amount.toFixed(2)}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="6" className="text-center text-muted py-4">
                              No items found
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Additional Charges */}
                  {invoice.additionalCharges && invoice.additionalCharges.length > 0 && (
                    <div className="mb-4">
                      <h6 className="fw-bold mb-3">Additional Charges</h6>
                      <div className="bg-light rounded p-3">
                        {invoice.additionalCharges.map((charge, index) => (
                          <div key={index} className="d-flex justify-content-between mb-2">
                            <span>{charge.name}:</span>
                            <span className="fw-semibold">${charge.amount.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Totals */}
                  <div className="row justify-content-end">
                    <div className="col-md-6">
                      <div className="bg-light rounded p-4">
                        <div className="d-flex justify-content-between mb-2">
                          <span className="text-muted">Subtotal:</span>
                          <span className="fw-semibold">${totals.subtotal.toFixed(2)}</span>
                        </div>
                        
                        {totals.tax > 0 && (
                          <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Tax:</span>
                            <span className="fw-semibold">${totals.tax.toFixed(2)}</span>
                          </div>
                        )}
                        
                        {totals.discount > 0 && (
                          <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Discount:</span>
                            <span className="fw-semibold text-danger">-${totals.discount.toFixed(2)}</span>
                          </div>
                        )}
                        
                        {invoice.globalDiscount > 0 && (
                          <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Global Discount ({invoice.globalDiscount}%):</span>
                            <span className="fw-semibold text-danger">
                              -${((totals.subtotal * invoice.globalDiscount) / 100).toFixed(2)}
                            </span>
                          </div>
                        )}
                        
                        <div className="d-flex justify-content-between pt-3 border-top">
                          <span className="h5 fw-bold">Total:</span>
                          <span className="h5 fw-bold text-primary">${invoice.amount.toFixed(2)}</span>
                        </div>
                        
                        {invoice.paid > 0 && (
                          <div className="d-flex justify-content-between mt-3 pt-2 border-top">
                            <span className="text-success fw-semibold">Amount Paid:</span>
                            <span className="text-success fw-semibold">${invoice.paid.toFixed(2)}</span>
                          </div>
                        )}
                        
                        {balanceDue > 0 && (
                          <div className="d-flex justify-content-between mt-2">
                            <span className="text-danger fw-semibold">Balance Due:</span>
                            <span className="text-danger fw-semibold">${balanceDue.toFixed(2)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Notes & Terms */}
                  <div className="row mt-5">
                    {(invoice.notes || invoice.terms) && (
                      <div className="col-md-6">
                        {invoice.notes && (
                          <div className="mb-4">
                            <h6 className="fw-bold mb-2 d-flex align-items-center gap-2">
                              <FileText size={16} /> Notes:
                            </h6>
                            <div className="bg-light rounded p-3">
                              <p className="mb-0 small">{invoice.notes}</p>
                            </div>
                          </div>
                        )}
                        
                        {invoice.terms && (
                          <div>
                            <h6 className="fw-bold mb-2">Terms & Conditions:</h6>
                            <div className="bg-light rounded p-3">
                              <p className="mb-0 small">{invoice.terms}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                    
                    <div className={`${invoice.notes || invoice.terms ? 'col-md-6' : 'col-md-12'}`}>
                      <div className="bg-light rounded p-4 text-center">
                        <div className="mb-3">
                          <p className="fw-bold mb-1">Authorized Signature</p>
                          <p className="text-muted small mb-3">{invoice.signatureName || 'Not Specified'}</p>
                          <div className="border-bottom pb-3 mb-3" style={{ minHeight: '60px' }}>
                            {/* Signature line */}
                          </div>
                        </div>
                        <p className="text-muted small mb-0">
                          Thank you for your business!<br />
                          Please make payment within 30 days of invoice date.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar - Right Column */}
            <div className="col-lg-4">
              {/* Status Card */}
              <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                  <h6 className="fw-bold mb-3">Invoice Status</h6>
                  <div className="mb-3">
                    {getStatusBadge(invoice.status)}
                  </div>
                  
                  <div className="small">
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Invoice ID:</span>
                      <span className="fw-semibold">{invoice.id}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Created:</span>
                      <span>{invoice.createdOn}</span>
                    </div>
                    {invoice.dueDate && (
                      <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted">Due Date:</span>
                        <span className="fw-semibold">{invoice.dueDate}</span>
                      </div>
                    )}
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Payment Mode:</span>
                      <span className="fw-semibold">{invoice.paymentMode}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                  <h6 className="fw-bold mb-3">Quick Actions</h6>
                  <div className="d-grid gap-2">
                    <button 
                      className="btn btn-outline-primary"
                      onClick={() => window.location.href = `/invoices/create?id=${invoice.id}`}
                    >
                      <Edit size={16} className="me-2" /> Edit Invoice
                    </button>
                    <button className="btn btn-outline-secondary" onClick={downloadInvoicePDF}>
                      <Download size={16} className="me-2" /> Download PDF
                    </button>
                    <button className="btn btn-outline-secondary" onClick={handlePrint}>
                      <Printer size={16} className="me-2" /> Print Invoice
                    </button>
                    <button className="btn btn-outline-info">
                      <Send size={16} className="me-2" /> Send via Email
                    </button>
                    <button className="btn btn-outline-success">
                      <DollarSign size={16} className="me-2" /> Record Payment
                    </button>
                  </div>
                </div>
              </div>

              {/* Payment Summary */}
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <h6 className="fw-bold mb-3">Payment Summary</h6>
                  <div className="mb-3">
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Total Amount:</span>
                      <span className="fw-bold">${invoice.amount.toFixed(2)}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Paid Amount:</span>
                      <span className="text-success fw-semibold">${invoice.paid.toFixed(2)}</span>
                    </div>
                    {balanceDue > 0 && (
                      <div className="d-flex justify-content-between pt-2 border-top">
                        <span className="text-danger fw-bold">Balance Due:</span>
                        <span className="text-danger fw-bold">${balanceDue.toFixed(2)}</span>
                      </div>
                    )}
                    {balanceDue <= 0 && invoice.paid > 0 && (
                      <div className="d-flex justify-content-between pt-2 border-top">
                        <span className="text-success fw-bold">Fully Paid</span>
                        <span className="text-success fw-bold">✓</span>
                      </div>
                    )}
                  </div>
                  
                  {balanceDue > 0 && (
                    <div className="alert alert-warning small mb-0">
                      <div className="d-flex align-items-center gap-2">
                        <AlertCircle size={14} />
                        <span>Payment is pending. Due date: {invoice.dueDate || 'Not specified'}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          .card { border: none !important; box-shadow: none !important; }
          .container-fluid { padding: 0 !important; }
        }
        
        .table-dark th {
          background-color: #212529;
          color: white;
        }
        
        .badge {
          font-size: 0.75em;
          padding: 0.35em 0.65em;
        }
      `}</style>

      <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    </>
  );
};

export default InvoiceView;