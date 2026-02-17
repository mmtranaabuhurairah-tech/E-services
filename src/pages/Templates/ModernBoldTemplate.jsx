import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

const ModernBoldTemplate = ({ invoice, totals }) => {
    if (!invoice) return null;

    return (
        <div className="modern-bold-template bg-white text-dark shadow-sm mx-auto d-flex" style={{ maxWidth: '850px', minHeight: '1100px', fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif" }}>
            {/* Bold Left Sidebar */}
            <div className="sidebar bg-primary text-white p-5 d-flex flex-column justify-content-between" style={{ width: '30%' }}>
                <div>
                    <div className="mb-5">
                        <h4 className="fw-bold mb-1 text-uppercase">{invoice.company?.companyName || "MIGHTY MEDIA"}</h4>
                        <p className="small opacity-75">{invoice.company?.tradeName || "TECH SOLUTIONS"}</p>
                    </div>

                    <div className="mb-5 pt-4">
                        <h6 className="text-uppercase small fw-bold mb-3 opacity-50">Information</h6>
                        <div className="small space-y-3">
                            <p className="mb-2 d-flex align-items-center gap-2"><MapPin size={14} /> {invoice.company?.streetAddress || "123 Business St"}, {invoice.company?.city || "NY"}</p>
                            <p className="mb-2 d-flex align-items-center gap-2"><Mail size={14} /> {invoice.company?.email || "billing@mmt.com"}</p>
                            <p className="mb-0 d-flex align-items-center gap-2"><Phone size={14} /> {invoice.company?.phone || "+1 234 567 890"}</p>
                        </div>
                    </div>
                </div>

                <div className="opacity-50 small">
                    <p className="mb-0">{invoice.company?.website || "www.mightymedia.com"}</p>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="main-content p-5 flex-grow-1 bg-white">
                <div className="d-flex justify-content-between align-items-start mb-5 pb-3 border-bottom border-light">
                    <div>
                        <h1 className="display-6 fw-bold text-primary mb-0">
                            {invoice.type === 'quotation' ? 'QUOTATION' : invoice.type === 'sales_order' ? 'SALES ORDER' : 'INVOICE'}
                        </h1>
                        <p className="text-muted">
                            {invoice.type === 'quotation' ? 'Quotation' : invoice.type === 'sales_order' ? 'Order' : 'Invoice'} No: <span className="text-dark fw-bold">{invoice.id}</span>
                        </p>
                    </div>
                    <div className="text-end">
                        <p className="text-muted mb-0 small uppercase fw-bold">Issued on</p>
                        <p className="fw-bold">{invoice.createdOn}</p>
                    </div>
                </div>

                <div className="mb-5">
                    <h6 className="text-uppercase small fw-bold mb-3 text-muted">Customer Details</h6>
                    <h5 className="fw-bold text-dark">{invoice.customer?.name}</h5>
                    <p className="text-muted small mb-0">{invoice.customer?.address}</p>
                    <p className="text-muted small">{invoice.customer?.phone}</p>
                </div>

                <table className="table table-borderless mb-5">
                    <thead className="border-bottom-2 border-primary">
                        <tr>
                            <th className="py-3 text-uppercase small fw-bold text-primary">Service/Product</th>
                            <th className="py-3 text-center text-uppercase small fw-bold text-primary">Qty</th>
                            <th className="py-3 text-end text-uppercase small fw-bold text-primary">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {invoice.items?.map((item, index) => (
                            <tr key={index} className="border-bottom border-light">
                                <td className="py-3">
                                    <p className="fw-bold mb-0 text-dark">{item.product}</p>
                                    <small className="text-muted">${item.rate.toFixed(2)} per unit</small>
                                </td>
                                <td className="py-3 text-center align-middle">{item.quantity}</td>
                                <td className="py-3 text-end align-middle fw-bold text-dark">${item.amount.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="row justify-content-end mb-5">
                    <div className="col-md-7 text-end">
                        <div className="d-flex justify-content-between py-2 border-bottom border-light">
                            <span className="text-muted">Subtotal</span>
                            <span className="fw-bold text-dark">${totals.subtotal.toFixed(2)}</span>
                        </div>
                        <div className="d-flex justify-content-between py-3">
                            <h4 className="fw-bold text-primary">Total Amount</h4>
                            <h4 className="fw-bold text-primary">${invoice.amount.toFixed(2)}</h4>
                        </div>
                    </div>
                </div>

                <div className="pt-5 mt-5">
                    <h6 className="text-uppercase small fw-bold mb-2">Message</h6>
                    <p className="small text-muted">{invoice.notes || "We appreciate your continued partnership. Feel free to reach out for any clarifications regarding this invoice."}</p>
                </div>
            </div>

            <style jsx>{`
                .modern-bold-template .sidebar {
                    background-color: #2563eb !important;
                }
                .modern-bold-template .text-primary {
                    color: #2563eb !important;
                }
                .space-y-3 p {
                     margin-bottom: 0.75rem;
                }
            `}</style>
        </div>
    );
};

export default ModernBoldTemplate;
