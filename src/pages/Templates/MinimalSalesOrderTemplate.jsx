import React from 'react';
import { Mail, Phone, MapPin, Package, Calendar, User, FileText, Truck, CheckCircle, Building } from 'lucide-react';

const MinimalSalesOrderTemplate = ({ invoice, totals }) => {
    if (!invoice) return null;

    return (
        <div className="minimal-sales-order-template bg-white text-dark mx-auto" style={{ maxWidth: '900px', minHeight: '1100px', fontFamily: "'Helvetica', 'Arial', sans-serif" }}>
            {/* Minimalist Header */}
            <div className="p-5 border-bottom" style={{ borderBottomWidth: '4px', borderColor: '#2563eb' }}>
                <div className="row">
                    <div className="col-6">
                        <h1 className="fw-bold mb-0" style={{ fontSize: '2rem', color: '#1e293b' }}>SALES ORDER</h1>
                        <p className="text-muted mb-0 mt-1">#{invoice.id}</p>
                    </div>
                    <div className="col-6 text-end">
                        <h4 className="fw-bold mb-1" style={{ color: '#1e293b' }}>{invoice.company?.companyName || "Mighty Media Tech"}</h4>
                        <p className="small text-muted mb-0">{invoice.company?.email || "sales@mightymedia.com"}</p>
                        <p className="small text-muted mb-0">{invoice.company?.phone || "+1 (555) 001-2233"}</p>
                    </div>
                </div>
            </div>

            <div className="p-5">
                {/* Info Grid */}
                <div className="row mb-5">
                    <div className="col-md-6">
                        <div className="mb-4">
                            <p className="text-uppercase small fw-bold text-muted mb-2" style={{ letterSpacing: '1px' }}>Customer</p>
                            <h5 className="fw-bold mb-1" style={{ color: '#1e293b' }}>{invoice.customer?.name}</h5>
                            <p className="small text-muted mb-0">{invoice.customer?.email}</p>
                            <p className="small text-muted mb-0">{invoice.customer?.phone}</p>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="row">
                            <div className="col-6">
                                <p className="text-uppercase small fw-bold text-muted mb-2" style={{ letterSpacing: '1px' }}>Order Date</p>
                                <p className="mb-0">{invoice.createdOn}</p>
                            </div>
                            <div className="col-6">
                                <p className="text-uppercase small fw-bold text-muted mb-2" style={{ letterSpacing: '1px' }}>Status</p>
                                <span className="badge" style={{ background: '#2563eb', color: 'white' }}>
                                    {invoice.status === 'delivered' ? 'Delivered' : invoice.status === 'confirmed' ? 'Confirmed' : 'Pending'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Items Table - Clean Design */}
                <div className="mb-5">
                    <table className="table">
                        <thead>
                            <tr style={{ borderBottom: '2px solid #2563eb' }}>
                                <th className="py-3 border-0 text-uppercase small fw-bold" style={{ color: '#64748b' }}>Item</th>
                                <th className="py-3 border-0 text-uppercase small fw-bold text-center" style={{ color: '#64748b' }}>Qty</th>
                                <th className="py-3 border-0 text-uppercase small fw-bold text-end" style={{ color: '#64748b' }}>Price</th>
                                <th className="py-3 border-0 text-uppercase small fw-bold text-end" style={{ color: '#64748b' }}>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoice.items?.map((item, index) => (
                                <tr key={index} style={{ borderBottom: '1px solid #e2e8f0' }}>
                                    <td className="py-4">
                                        <p className="fw-semibold mb-0" style={{ color: '#1e293b' }}>{item.product}</p>
                                    </td>
                                    <td className="py-4 text-center">{item.quantity}</td>
                                    <td className="py-4 text-end text-muted">${item.rate.toFixed(2)}</td>
                                    <td className="py-4 text-end fw-semibold" style={{ color: '#1e293b' }}>${item.amount.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Summary Section */}
                <div className="row">
                    <div className="col-md-7">
                        <div className="p-4" style={{ background: '#f8fafc', borderRadius: '8px' }}>
                            <h6 className="fw-bold mb-3" style={{ color: '#1e293b' }}>Order Notes</h6>
                            <p className="small text-muted mb-0">
                                {invoice.notes || "Thank you for your order. We will process and ship your items according to the agreed terms."}
                            </p>
                        </div>
                    </div>
                    <div className="col-md-5">
                        <div className="ms-md-4">
                            <div className="d-flex justify-content-between mb-3 pb-3" style={{ borderBottom: '1px solid #e2e8f0' }}>
                                <span className="text-muted">Subtotal</span>
                                <span className="fw-semibold">${totals.subtotal.toFixed(2)}</span>
                            </div>
                            {totals.tax > 0 && (
                                <div className="d-flex justify-content-between mb-3 pb-3" style={{ borderBottom: '1px solid #e2e8f0' }}>
                                    <span className="text-muted">Tax</span>
                                    <span className="fw-semibold">${totals.tax.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="d-flex justify-content-between align-items-center p-3" style={{ background: '#2563eb', borderRadius: '8px' }}>
                                <span className="fw-bold text-white">Total</span>
                                <span className="h4 fw-bold mb-0 text-white">${invoice.amount.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-5 pt-5 text-center" style={{ borderTop: '1px solid #e2e8f0' }}>
                    <p className="small text-muted mb-0">
                        This sales order is generated electronically and is valid without signature.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default MinimalSalesOrderTemplate;
