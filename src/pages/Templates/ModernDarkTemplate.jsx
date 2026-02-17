import React from 'react';
import { Mail, Phone, MapPin, Globe, Award, ShieldCheck, CreditCard } from 'lucide-react';

const ModernDarkTemplate = ({ invoice, totals }) => {
    if (!invoice) return null;

    return (
        <div className="modern-dark-template bg-white text-dark shadow-lg mx-auto" style={{ maxWidth: '900px', minHeight: '1100px', fontFamily: "'Inter', sans-serif" }}>
            {/* Header Band */}
            <div className="bg-dark text-white p-5 d-flex justify-content-between align-items-center">
                <div>
                    <h1 className="display-4 fw-bold mb-0 text-uppercase tracking-wider">
                        {invoice.type === 'quotation' ? 'Quotation' : invoice.type === 'sales_order' ? 'Sales Order' : 'Invoice'}
                    </h1>
                    <p className="opacity-75 mb-0">No: {invoice.id}</p>
                </div>
                <div className="text-end">
                    <div className="d-flex align-items-center gap-2 justify-content-end mb-2">
                        <ShieldCheck className="text-warning" size={24} />
                        <h4 className="fw-bold mb-0">{invoice.company?.companyName || "Mighty Media"}</h4>
                    </div>
                    <p className="small opacity-75 mb-0">{invoice.company?.tradeName || "Professional Business Services"}</p>
                </div>
            </div>

            <div className="p-5">
                {/* Company & Client Info */}
                <div className="row mb-5 pb-4 border-bottom">
                    <div className="col-md-6">
                        <h6 className="text-uppercase text-muted fw-bold mb-3 small tracking-widest">Billed From</h6>
                        <h5 className="fw-bold mb-2">{invoice.company?.companyName || "Mighty Media Tech"}</h5>
                        <div className="text-muted small">
                            <p className="mb-1 d-flex align-items-center gap-2"><MapPin size={14} /> {invoice.company?.streetAddress || "123 Business Street"}, {invoice.company?.city || "NY"}</p>
                            <p className="mb-1 d-flex align-items-center gap-2"><Mail size={14} /> {invoice.company?.email || "billing@mightymedia.com"}</p>
                            <p className="mb-0 d-flex align-items-center gap-2"><Phone size={14} /> {invoice.company?.phone || "+1 (555) 001-2233"}</p>
                        </div>
                    </div>
                    <div className="col-md-6 text-md-end mt-4 mt-md-0">
                        <h6 className="text-uppercase text-muted fw-bold mb-3 small tracking-widest">Billed To</h6>
                        <h5 className="fw-bold mb-2">{invoice.customer?.name}</h5>
                        <div className="text-muted small">
                            <p className="mb-1">{invoice.customer?.email}</p>
                            <p className="mb-1">{invoice.customer?.phone}</p>
                            <p className="mb-0">Date: {invoice.createdOn}</p>
                            {invoice.dueDate && <p className="mb-0 text-danger fw-bold">Due Date: {invoice.dueDate}</p>}
                        </div>
                    </div>
                </div>

                {/* Item Table */}
                <div className="mb-5">
                    <table className="table table-borderless custom-table">
                        <thead>
                            <tr className="bg-light border-bottom border-dark">
                                <th className="py-3 px-3 text-uppercase small fw-bold">Description</th>
                                <th className="py-3 text-center text-uppercase small fw-bold">Qty</th>
                                <th className="py-3 text-end text-uppercase small fw-bold">Rate</th>
                                <th className="py-3 text-end text-uppercase small fw-bold">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoice.items?.map((item, index) => (
                                <tr key={index} className="border-bottom">
                                    <td className="py-4 px-3">
                                        <p className="fw-bold mb-0">{item.product}</p>
                                    </td>
                                    <td className="py-4 text-center">{item.quantity}</td>
                                    <td className="py-4 text-end">${item.rate.toFixed(2)}</td>
                                    <td className="py-4 text-end fw-bold">${item.amount.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Totals & Notes */}
                <div className="row mt-5">
                    <div className="col-md-7">
                        <div className="pe-md-5">
                            <h6 className="text-uppercase fw-bold mb-3 small border-bottom pb-2">Notes & Payment Details</h6>
                            <p className="small text-muted mb-4">{invoice.notes || "Thank you for your business. Please make payment within the due date."}</p>

                            <div className="bg-light p-3 rounded">
                                <p className="small mb-1 fw-bold">Payment Method:</p>
                                <p className="small text-muted mb-0 d-flex align-items-center gap-2">
                                    <CreditCard size={14} /> Bank Transfer / Online
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-5 text-end">
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Subtotal:</span>
                            <span className="fw-bold">${totals.subtotal.toFixed(2)}</span>
                        </div>
                        {totals.tax > 0 && (
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Tax:</span>
                                <span className="fw-bold">${totals.tax.toFixed(2)}</span>
                            </div>
                        )}
                        {totals.discount > 0 && (
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Discount:</span>
                                <span className="fw-bold text-danger">-${totals.discount.toFixed(2)}</span>
                            </div>
                        )}
                        <div className="d-flex justify-content-between mt-3 pt-3 border-top border-dark border-2">
                            <span className="h4 fw-bold mb-0">Total:</span>
                            <span className="h4 fw-bold mb-0 text-dark">${invoice.amount.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-5 pt-5 text-center border-top border-light">
                    <div className="mb-4 d-inline-block border-bottom border-dark pb-3 px-5">
                        <p className="fw-bold mb-0">Authorized Signature</p>
                        {invoice.signatureUrl ? (
                            <img src={invoice.signatureUrl} alt="Signature" style={{ maxHeight: '60px' }} className="mt-2" />
                        ) : (
                            <div style={{ height: '60px' }}></div>
                        )}
                    </div>
                    <p className="small text-muted opacity-50">Invoice generated by MMT E-Services System</p>
                </div>
            </div>

            <style>{`
        .modern-dark-template .tracking-wider { letter-spacing: 0.15em; }
        .modern-dark-template .tracking-widest { letter-spacing: 0.25em; }
        .modern-dark-template .custom-table tbody tr:last-child { border-bottom: none !important; }
      `}</style>
        </div>
    );
};

export default ModernDarkTemplate;
