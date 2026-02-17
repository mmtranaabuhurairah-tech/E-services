import React from 'react';
import { Mail, Phone, MapPin, FileText, Calendar, User, DollarSign, Clock, Star } from 'lucide-react';

const PremiumQuotationTemplate = ({ invoice, totals }) => {
    if (!invoice) return null;

    // Calculate validity date (30 days from creation)
    const validityDate = invoice.createdOn ?
        new Date(new Date(invoice.createdOn.split('/').reverse().join('-')).getTime() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-GB')
        : 'N/A';

    return (
        <div className="premium-quotation-template bg-white text-dark mx-auto" style={{ maxWidth: '900px', minHeight: '1100px', fontFamily: "'Georgia', serif" }}>
            {/* Elegant Header */}
            <div className="text-center p-5" style={{ background: 'linear-gradient(to bottom, #1e293b 0%, #334155 100%)', color: 'white' }}>
                <div className="mb-3">
                    <Star size={32} className="mb-2" style={{ color: '#fbbf24' }} />
                </div>
                <h1 className="display-6 fw-bold mb-2" style={{ letterSpacing: '3px' }}>QUOTATION</h1>
                <p className="mb-0 opacity-75">Professional Price Proposal</p>
                <div className="mt-4 d-inline-block px-4 py-2" style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '50px' }}>
                    <span className="small">Quote #</span>
                    <span className="fw-bold ms-2">{invoice.id}</span>
                </div>
            </div>

            <div className="p-5">
                {/* Company & Client Cards */}
                <div className="row g-4 mb-5">
                    <div className="col-md-6">
                        <div className="h-100 p-4" style={{ background: '#f8fafc', borderLeft: '4px solid #1e293b', borderRadius: '4px' }}>
                            <p className="text-uppercase small fw-bold mb-3" style={{ color: '#64748b', letterSpacing: '1px' }}>Quotation From</p>
                            <h5 className="fw-bold mb-2" style={{ color: '#1e293b' }}>{invoice.company?.companyName || "Mighty Media Tech"}</h5>
                            <div className="small text-muted">
                                <p className="mb-1">{invoice.company?.streetAddress || "123 Business Street"}</p>
                                <p className="mb-1">{invoice.company?.city || "NY"}</p>
                                <p className="mb-1">{invoice.company?.email || "quotes@mightymedia.com"}</p>
                                <p className="mb-0">{invoice.company?.phone || "+1 (555) 001-2233"}</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="h-100 p-4" style={{ background: '#fef3c7', borderLeft: '4px solid #fbbf24', borderRadius: '4px' }}>
                            <p className="text-uppercase small fw-bold mb-3" style={{ color: '#92400e', letterSpacing: '1px' }}>Quotation To</p>
                            <h5 className="fw-bold mb-2" style={{ color: '#1e293b' }}>{invoice.customer?.name}</h5>
                            <div className="small" style={{ color: '#78350f' }}>
                                <p className="mb-1">{invoice.customer?.email}</p>
                                <p className="mb-1">{invoice.customer?.phone}</p>
                                <p className="mb-0">Date: {invoice.createdOn}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Validity Notice */}
                <div className="alert mb-4 text-center" style={{ background: '#fef3c7', border: '2px dashed #fbbf24', borderRadius: '8px' }}>
                    <p className="fw-bold mb-1" style={{ color: '#92400e' }}>Valid Until: {validityDate}</p>
                    <p className="small mb-0" style={{ color: '#78350f' }}>This quotation expires 30 days from issue date</p>
                </div>

                {/* Items Table */}
                <div className="mb-5">
                    <h5 className="fw-bold mb-4 pb-2" style={{ color: '#1e293b', borderBottom: '2px solid #1e293b' }}>Proposed Items & Services</h5>
                    <table className="table">
                        <thead>
                            <tr style={{ background: '#1e293b', color: 'white' }}>
                                <th className="py-3 px-3 border-0">Description</th>
                                <th className="py-3 border-0 text-center">Quantity</th>
                                <th className="py-3 border-0 text-end">Unit Price</th>
                                <th className="py-3 border-0 text-end">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoice.items?.map((item, index) => (
                                <tr key={index} style={{ borderBottom: '1px solid #e2e8f0' }}>
                                    <td className="py-4 px-3">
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

                {/* Summary */}
                <div className="row">
                    <div className="col-md-7">
                        <div className="pe-md-4">
                            <h6 className="fw-bold mb-3" style={{ color: '#1e293b' }}>Terms & Conditions</h6>
                            <div className="p-3 mb-3" style={{ background: '#f8fafc', borderRadius: '8px' }}>
                                <p className="small text-muted mb-0">
                                    {invoice.notes || "This quotation is subject to our standard terms and conditions. Prices are valid for 30 days from the date of issue."}
                                </p>
                            </div>
                            <div className="p-3" style={{ background: '#fef3c7', borderRadius: '8px' }}>
                                <p className="small fw-bold mb-2" style={{ color: '#92400e' }}>Payment Terms:</p>
                                <ul className="small mb-0 ps-3" style={{ color: '#78350f' }}>
                                    <li>50% advance payment required</li>
                                    <li>Balance due upon completion</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-5">
                        <div className="p-4" style={{ background: '#f8fafc', borderRadius: '8px' }}>
                            <div className="d-flex justify-content-between mb-3">
                                <span className="text-muted">Subtotal:</span>
                                <span className="fw-semibold">${totals.subtotal.toFixed(2)}</span>
                            </div>
                            {totals.tax > 0 && (
                                <div className="d-flex justify-content-between mb-3">
                                    <span className="text-muted">Tax:</span>
                                    <span className="fw-semibold">${totals.tax.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="d-flex justify-content-between align-items-center p-3 mt-3" style={{ background: '#1e293b', borderRadius: '8px' }}>
                                <span className="fw-bold text-white">Total Quote:</span>
                                <span className="h4 fw-bold mb-0 text-white">${invoice.amount.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-5 pt-5 text-center" style={{ borderTop: '2px solid #1e293b' }}>
                    <div className="mb-3">
                        <p className="fw-bold mb-2" style={{ color: '#1e293b' }}>Authorized Signature</p>
                        <div className="d-inline-block px-5 py-3" style={{ borderBottom: '2px solid #1e293b' }}>
                            <div style={{ height: '40px', width: '200px' }}></div>
                        </div>
                    </div>
                    <p className="small text-muted">
                        Thank you for considering our proposal. We look forward to working with you.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PremiumQuotationTemplate;
