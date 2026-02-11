import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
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
  User,
  AlertCircle,
  Palette,
  Clock,
  CheckCircle2,
  X
} from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import emailjs from '@emailjs/browser';
import RecordPaymentModal from '../components/RecordPaymentModal';
import TemplateRegistry from '../components/TemplateRegistry';
import { fetchInvoiceById, recordPayment } from '../services/api';
import { hasPermission } from '../utils/permissions';

// import { useSearchParams } from 'react-router-dom'; (ensure this is imported at top)
const InvoiceView = () => {
  const [searchParams] = useSearchParams();
  const [invoice, setInvoice] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('details');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [userTemplates, setUserTemplates] = useState([]);

  useEffect(() => {
    const loadInvoice = async () => {
      try {
        const invoiceId = searchParams.get('id');
        if (!invoiceId) {
          setIsLoading(false);
          return;
        }

        const { data: foundInvoice } = await fetchInvoiceById(invoiceId);

        if (foundInvoice) {
          const toNum = (val) => {
            const num = parseFloat(val);
            return isNaN(num) ? 0 : num;
          };

          const formattedItems = (foundInvoice.items || []).map(item => ({
            ...item,
            rate: toNum(item.rate),
            quantity: toNum(item.quantity),
            tax: toNum(item.tax),
            amount: toNum(item.amount),
            discount: toNum(item.discount)
          }));

          const formattedCharges = (foundInvoice.additionalCharges || []).map(charge => ({
            ...charge,
            amount: toNum(charge.amount)
          }));

          const formattedInvoice = {
            ...foundInvoice,
            id: foundInvoice.invoiceNumber || foundInvoice.id,
            dbId: foundInvoice.id,
            items: formattedItems,
            additionalCharges: formattedCharges,
            notes: foundInvoice.notes || '',
            terms: foundInvoice.terms || '',
            subtotal: toNum(foundInvoice.subtotal || formattedItems.reduce((sum, item) => sum + item.amount, 0)),
            taxTotal: toNum(foundInvoice.taxTotal || formattedItems.reduce((sum, item) => sum + ((item.amount * item.tax) / 100), 0)),
            discountTotal: toNum(foundInvoice.discountTotal || 0),
            customer: foundInvoice.customerSnapshot || { name: 'Unknown Customer', email: '', phone: '', avatar: '' },
            amount: toNum(foundInvoice.totalAmount || foundInvoice.amount),
            paid: toNum(foundInvoice.amountPaid || foundInvoice.paid),
            globalDiscount: toNum(foundInvoice.globalDiscount),
            companyId: foundInvoice.companyId,
            createdOn: foundInvoice.invoiceDate ? new Date(foundInvoice.invoiceDate).toLocaleDateString('en-GB') : 'N/A'
          };

          setInvoice(formattedInvoice);
        }
      } catch (error) {
        console.error('Error loading invoice:', error);
      } finally {
        setIsLoading(false);
      }
    };

    // Load user templates
    const storedUserTemplates = localStorage.getItem('userUploadedTemplates');
    if (storedUserTemplates) {
      try {
        setUserTemplates(JSON.parse(storedUserTemplates));
      } catch (err) {
        console.error("Error loading user templates:", err);
      }
    }

    loadInvoice();
  }, [searchParams]);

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





  const getStatusBadge = (status) => {
    const statusConfig = {
      'paid': { class: 'badge bg-success', label: 'Paid', icon: <CheckCircle2 size={14} className="me-1" /> },
      'refunded': { class: 'badge bg-info', label: 'Refunded', icon: <ArrowLeft size={14} className="me-1" /> },
      'cancelled': { class: 'badge bg-danger', label: 'Cancelled', icon: <X size={14} className="me-1" /> },
      'partially-paid': { class: 'badge bg-primary', label: 'Partially Paid', icon: <Clock size={14} className="me-1" /> },
      'overdue': { class: 'badge bg-danger', label: 'Overdue', icon: <AlertCircle size={14} className="me-1" /> },
      'unpaid': { class: 'badge bg-warning text-dark', label: 'Unpaid', icon: <Clock size={14} className="me-1" /> },
      'draft': { class: 'badge bg-secondary', label: 'Draft', icon: <FileText size={14} className="me-1" /> }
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

  const handleRecordPayment = () => {
    setShowPaymentModal(true);
  };

  const handleSavePayment = async (paymentDetails) => {
    if (!invoice) return;

    try {
      await recordPayment({
        invoiceId: invoice.dbId || invoice.id,
        amount: paymentDetails.amount,
        paymentDate: paymentDetails.date,
        paymentMethod: paymentDetails.method,
        note: paymentDetails.notes,
        reference: paymentDetails.reference,
        bankAccountId: paymentDetails.bankAccountId
      });

      // Refresh invoice data from backend
      const { data: updatedInvoiceData } = await fetchInvoiceById(invoice.dbId || invoice.id);

      // Apply formatting similar to useEffect
      const toNum = (val) => {
        const num = parseFloat(val);
        return isNaN(num) ? 0 : num;
      };

      const formattedItems = (updatedInvoiceData.items || []).map(item => ({
        ...item,
        rate: toNum(item.rate),
        quantity: toNum(item.quantity),
        tax: toNum(item.tax),
        amount: toNum(item.amount),
        discount: toNum(item.discount)
      }));

      const formattedInvoice = {
        ...updatedInvoiceData,
        id: updatedInvoiceData.invoiceNumber || updatedInvoiceData.id,
        dbId: updatedInvoiceData.id,
        items: formattedItems,
        amount: toNum(updatedInvoiceData.totalAmount || updatedInvoiceData.amount),
        paid: toNum(updatedInvoiceData.amountPaid || updatedInvoiceData.paid),
        companyId: updatedInvoiceData.companyId,
        createdOn: updatedInvoiceData.invoiceDate ? new Date(updatedInvoiceData.invoiceDate).toLocaleDateString('en-GB') : 'N/A'
      };

      setInvoice(formattedInvoice);
      setShowPaymentModal(false);
      alert('Payment recorded successfully!');
    } catch (error) {
      console.error('Error saving payment:', error);
      throw new Error(error.response?.data?.message || 'Failed to save payment');
    }
  };

  const handleTemplateChange = (e) => {
    const newId = parseInt(e.target.value);
    const updatedInvoice = { ...invoice, templateId: newId };
    setInvoice(updatedInvoice);

    // Save to localStorage
    const storedInvoices = localStorage.getItem('invoices');
    if (storedInvoices) {
      const invoices = JSON.parse(storedInvoices);
      const updatedInvoices = invoices.map(inv =>
        inv.id === invoice.id ? { ...inv, templateId: newId } : inv
      );
      localStorage.setItem('invoices', JSON.stringify(updatedInvoices));
    }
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
      <style>{`
        .text-primary { color: #000 !important; }
        .btn-primary { background-color: #000 !important; border-color: #000 !important; color: #fff !important; }
        .btn-primary:hover { background-color: #333 !important; border-color: #333 !important; }
        .btn-outline-primary { color: #000 !important; border-color: #000 !important; }
        .btn-outline-primary:hover { background-color: #000 !important; color: #fff !important; }
        .btn-outline-info { color: #000 !important; border-color: #000 !important; }
        .btn-outline-info:hover { background-color: #000 !important; color: #fff !important; }
        .bg-primary { background-color: #000 !important; }
        .badge.bg-success { background-color: #000 !important; color: #fff !important; }
        .badge.bg-primary { background-color: #444 !important; }
        .table-dark { background-color: #000 !important; border-color: #000 !important; }
      `}</style>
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
              {hasPermission('invoices', 'read') && (
                <>
                  <button className="btn btn-outline-secondary" onClick={handlePrint}>
                    <Printer size={16} className="me-2" />Print
                  </button>
                  <button className="btn btn-outline-primary" onClick={downloadInvoicePDF}>
                    <Download size={16} className="me-2" />Download PDF
                  </button>
                </>
              )}
              {hasPermission('invoices', 'update') && (
                <button
                  className="btn btn-primary"
                  onClick={() => window.location.href = `/invoices/create?id=${invoice.id}`}
                >
                  <Edit size={16} className="me-2" />Edit Invoice
                </button>
              )}
            </div>
          </div>

          <div className="row">
            {/* Main Content - Left Column */}
            <div className="col-lg-8">
              {/* Invoice Preview Card */}
              <div className="card border-0 shadow-sm mb-4" id="printable-invoice">
                <div className="card-body p-0"> {/* Remove default padding for template design */}
                  {invoice.templateId && userTemplates.find(t => t.id === invoice.templateId) ? (
                    <div className="p-5 text-center bg-white" style={{ minHeight: '600px' }}>
                      <div className="py-5">
                        <FileText size={64} className="text-primary opacity-25 mb-4" />
                        <h3 className="fw-bold">{userTemplates.find(t => t.id === invoice.templateId).name}</h3>
                        <p className="text-muted">User Uploaded Custom Template</p>
                        <div className="alert alert-info d-inline-block mt-4 rounded-4">
                          <small>This is a custom design uploaded by the user. Full dynamic rendering is active in the production engine.</small>
                        </div>
                        <div className="mt-5 text-start border rounded-4 p-4 mx-auto" style={{ maxWidth: '500px' }}>
                          <h6 className="fw-bold border-bottom pb-2 mb-3">Invoice Summary</h6>
                          <p className="mb-1"><strong>To:</strong> {invoice.customer.name}</p>
                          <p className="mb-1"><strong>Amount:</strong> ${invoice.amount.toFixed(2)}</p>
                          <p className="mb-0"><strong>Status:</strong> {invoice.status.toUpperCase()}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    TemplateRegistry.render(invoice.templateId || 3, { invoice, totals })
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar - Right Column */}
            <div className="col-lg-4">
              {/* Template Selection Dropdown */}
              <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                  <h6 className="fw-bold mb-3 d-flex align-items-center gap-2">
                    <Palette size={18} className="text-secondary" />
                    Switch Template
                  </h6>
                  <select
                    className="form-select shadow-sm border-dark border-opacity-25"
                    value={invoice.templateId || 3}
                    onChange={handleTemplateChange}
                  >
                    <optgroup label="Default Templates">
                      {TemplateRegistry.getTemplates().map(tmpl => (
                        <option key={tmpl.id} value={tmpl.id}>{tmpl.name}</option>
                      ))}
                    </optgroup>
                    {userTemplates.length > 0 && (
                      <optgroup label="Your Uploaded Designs">
                        {userTemplates.map(tmpl => (
                          <option key={tmpl.id} value={tmpl.id}>{tmpl.name}</option>
                        ))}
                      </optgroup>
                    )}
                  </select>
                  <p className="small text-muted mt-2 mb-0 italic">* Changes design instantly</p>
                </div>
              </div>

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
                    {hasPermission('invoices', 'update') && (
                      <button
                        className="btn btn-outline-primary"
                        onClick={() => window.location.href = `/invoices/create?id=${invoice.id}`}
                      >
                        <Edit size={16} className="me-2" /> Edit Invoice
                      </button>
                    )}
                    {hasPermission('invoices', 'read') && (
                      <>
                        <button className="btn btn-outline-secondary" onClick={downloadInvoicePDF}>
                          <Download size={16} className="me-2" /> Download PDF
                        </button>
                        <button className="btn btn-outline-secondary" onClick={handlePrint}>
                          <Printer size={16} className="me-2" /> Print Invoice
                        </button>
                      </>
                    )}
                    {hasPermission('send_invoice', 'read') && (
                      <button
                        className="btn btn-outline-info"
                        onClick={() => {
                          if (!invoice) return;
                          let customerEmail = invoice.customer?.email || '';
                          if (!customerEmail.trim()) {
                            customerEmail = prompt("Please enter customer's email address:", "mmt.ranaabuhurairah@gmail.com");
                            if (!customerEmail || !customerEmail.includes('@')) {
                              alert("Valid email is required.");
                              return;
                            }
                          }

                          alert("Generating PDF and sending email...");

                          const doc = new jsPDF();
                          // Professional Monochrome PDF
                          doc.setFontSize(22);
                          doc.text('INVOICE', 14, 25);
                          doc.setFontSize(10);
                          doc.text('Mighty Media Tech', 14, 35);
                          doc.text(`Invoice ID: ${invoice.id}`, 150, 35);

                          if (invoice.items && invoice.items.length > 0) {
                            autoTable(doc, {
                              startY: 50,
                              head: [['Product', 'Qty', 'Rate', 'Amount']],
                              body: invoice.items.map(item => [item.product, item.quantity, `$${item.rate}`, `$${item.amount.toFixed(2)}`]),
                              headStyles: { fillColor: [0, 0, 0] }
                            });
                          }

                          const pdfBase64 = doc.output('datauristring');

                          const templateParams = {
                            to_email: customerEmail,
                            customer_name: invoice.customer.name,
                            invoice_number: invoice.id,
                            invoice_date: invoice.createdOn,
                            status: invoice.status.toUpperCase(),
                            total_amount: `$${invoice.amount.toFixed(2)}`,
                            subtotal: `$${invoice.subtotal.toFixed(2)}`,
                            bank_details: invoice.bankAccount || 'Check invoice for bank details',
                            content: pdfBase64
                          };

                          emailjs.send(
                            'service_gag1ctb',
                            'template_yrqpb8e',
                            templateParams,
                            '0gbdurGip-DiD6r3t'
                          ).then(() => {
                            alert(`Invoice sent to ${customerEmail}!`);
                          }).catch(err => {
                            console.error(err);
                            alert("Failed to send email.");
                          });
                        }}
                      >
                        <Send size={16} className="me-2" /> Send via Email
                      </button>
                    )}
                    {(invoice.status !== 'paid' && invoice.status !== 'cancelled') && hasPermission('record_payment', 'read') && (
                      <button
                        className="btn btn-outline-success"
                        onClick={handleRecordPayment}
                      >
                        <DollarSign size={16} className="me-2" /> Record Payment
                      </button>
                    )}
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

              {/* Payment History */}
              {invoice.payments && invoice.payments.length > 0 && (
                <div className="card border-0 shadow-sm mt-4">
                  <div className="card-body">
                    <h6 className="fw-bold mb-3">Payment History</h6>
                    <div className="d-flex flex-column gap-3">
                      {invoice.payments.map((p, idx) => (
                        <div key={idx} className="border-bottom pb-2">
                          <div className="d-flex justify-content-between align-items-center mb-1">
                            <span className="fw-bold text-success">${parseFloat(p.amount).toFixed(2)}</span>
                            <div className="text-end">
                              <span className="badge bg-light text-dark border">{p.paymentMethod}</span>
                              {p.bankAccount && (
                                <div className="small text-muted mt-1" style={{ fontSize: '0.7rem' }}>
                                  To: {p.bankAccount.bankName} - {p.bankAccount.accountNumber}
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="small text-muted d-flex justify-content-between">
                            <span>{p.paymentDate && p.paymentDate.split('T')[0]}</span>
                            <span>{p.reference ? `#${p.reference}` : ''}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div >
      </div >

      <RecordPaymentModal
        invoice={invoice}
        show={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onSave={handleSavePayment}
      />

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