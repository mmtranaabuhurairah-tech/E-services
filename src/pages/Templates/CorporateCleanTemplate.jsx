import React from 'react';
import { Mail, Phone, MapPin, Building2, CheckCircle2, Info } from 'lucide-react';

const CorporateCleanTemplate = ({ invoice, totals }) => {
    if (!invoice) return null;

    return (
        <div className="corporate-clean-template bg-white text-dark shadow-sm mx-auto" style={{ maxWidth: '850px', minHeight: '1100px', fontFamily: "'Segoe UI', Roboto, sans-serif" }}>
            {/* Header with Blue Tint */}
            <div style={{ backgroundColor: '#f0f7ff', padding: '60px 50px' }}>
                <div className="d-flex justify-content-between align-items-start">
                    <div>
                        <div className="d-flex align-items-center gap-2 mb-4">
                            <div className="bg-primary rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px' }}>
                                <Building2 className="text-white" size={24} />
                            </div>
                            <h3 className="fw-bold mb-0 text-primary">{invoice.company?.companyName || "Mighty Media Tech"}</h3>
                        </div>
                        <p className="small text-muted mb-1 d-flex align-items-center gap-2"><MapPin size={14} /> {invoice.company?.streetAddress || "123 Business Street"}, {invoice.company?.city || "City"}, {invoice.company?.state || "State"}</p>
                        <p className="small text-muted mb-0 d-flex align-items-center gap-2"><Mail size={14} /> {invoice.company?.email || "accounts@mightymedia.co"}</p>
                    </div>
                    <div className="text-end">
                        <h1 className="display-6 fw-bold text-uppercase mb-2" style={{ color: '#004085', letterSpacing: '2px' }}>
                            {invoice.type === 'quotation' ? 'Quotation' : invoice.type === 'sales_order' ? 'Sales Order' : 'Invoice'}
                        </h1>
                        <div className="bg-white p-3 rounded border border-primary border-opacity-25 shadow-sm">
                            <p className="small mb-1">
                                <span className="text-muted">
                                    {invoice.type === 'quotation' ? 'Quotation' : invoice.type === 'sales_order' ? 'Order' : 'Invoice'} #:
                                </span> <span className="fw-bold">{invoice.id}</span>
                            </p>
                            <p className="small mb-0"><span className="text-muted">Date:</span> <span className="fw-bold">{invoice.createdOn}</span></p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-5">
                {/* Bill To Info */}
                <div className="row mb-5">
                    <div className="col-md-6">
                        <div className="p-4 rounded border-start border-4 border-primary bg-light">
                            <h6 className="text-primary fw-bold text-uppercase mb-3 small">Billing To</h6>
                            <h5 className="fw-bold mb-2">{invoice.customer?.name}</h5>
                            <p className="small text-muted mb-1">{invoice.customer?.email}</p>
                            <p className="small text-muted mb-0">{invoice.customer?.phone}</p>
                        </div>
                    </div>
                    <div className="col-md-6 d-flex flex-column justify-content-center text-md-end">
                        {invoice.dueDate && (
                            <div className="mt-2">
                                <span className="badge bg-danger bg-opacity-10 text-danger p-2 px-3 rounded-pill fw-bold">
                                    Payment Due: {invoice.dueDate}
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Goods / Services Table */}
                <div className="mb-5 overflow-hidden rounded shadow-sm border">
                    <table className="table m-0">
                        <thead style={{ backgroundColor: '#004085' }} className="text-white">
                            <tr>
                                <th className="py-3 px-4 border-0">Description</th>
                                <th className="py-3 text-center border-0">Quantity</th>
                                <th className="py-3 text-end border-0">Price</th>
                                <th className="py-3 text-end px-4 border-0">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoice.items?.map((item, index) => (
                                <tr key={index} className={index % 2 === 0 ? '' : 'bg-light'}>
                                    <td className="py-4 px-4">
                                        <p className="fw-semibold mb-0">{item.product}</p>
                                        <small className="text-muted">High-quality professional service rendered.</small>
                                    </td>
                                    <td className="py-4 text-center">{item.quantity}</td>
                                    <td className="py-4 text-end">${item.rate.toFixed(2)}</td>
                                    <td className="py-4 text-end px-4 fw-bold text-primary">${item.amount.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Summary Section */}
                <div className="row g-4 pt-4 border-top">
                    <div className="col-md-7">
                        <div className="bg-light p-4 rounded h-100 border">
                            <h6 className="fw-bold mb-3 d-flex align-items-center gap-2">
                                <Info size={18} className="text-primary" /> Terms & Conditions
                            </h6>
                            <p className="small text-muted lh-base">
                                {invoice.terms || "Standard business terms apply. Please ensure the payment is made via bank transfer or online portal before the specified due date."}
                            </p>
                            <div className="mt-4 pt-3 border-top">
                                <CheckCircle2 size={16} className="text-success me-2" />
                                <span className="small fw-bold text-success">Verified Secure Invoice</span>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-5">
                        <div className="p-3">
                            <div className="d-flex justify-content-between mb-3">
                                <span className="text-muted">Subtotal</span>
                                <span className="fw-semibold">${totals.subtotal.toFixed(2)}</span>
                            </div>
                            {totals.tax > 0 && (
                                <div className="d-flex justify-content-between mb-3 pb-3 border-bottom">
                                    <span className="text-muted">L-Tax (Included)</span>
                                    <span className="fw-semibold text-success">${totals.tax.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="d-flex justify-content-between align-items-center">
                                <h5 className="fw-bold mb-0">Total Amount</h5>
                                <h4 className="fw-bold mb-0 text-primary">${invoice.amount.toFixed(2)}</h4>
                            </div>
                            <p className="text-end small text-muted mt-1 italic">Taxes and discounts applied</p>
                        </div>
                    </div>
                </div>

                {/* Footer Signature */}
                <div className="mt-5 pt-5 text-end">
                    <div className="d-inline-block border-bottom border-secondary border-opacity-25 pb-2 min-w-200" style={{ minWidth: '200px' }}>
                        {invoice.signatureUrl ? (
                            <img src={invoice.signatureUrl} alt="Signature" style={{ maxHeight: '70px' }} className="mb-2" />
                        ) : (
                            <p className="mb-4 text-muted small opacity-25">Signature required</p>
                        )}
                    </div>
                    <p className="fw-bold mb-0 mt-2">{invoice.signatureName || "Authorized Manager"}</p>
                    <p className="small text-muted">{invoice.company?.companyName || "Mighty Media Tech"} (Accounts Dept)</p>
                </div>
            </div>
        </div>
    );
};

export default CorporateCleanTemplate;
