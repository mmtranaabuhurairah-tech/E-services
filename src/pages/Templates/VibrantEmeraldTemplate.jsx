import React from 'react';
import { Send, Target, Award } from 'lucide-react';

const VibrantEmeraldTemplate = ({ invoice, totals }) => {
    if (!invoice) return null;

    return (
        <div className="vibrant-emerald-template bg-white text-dark shadow-sm mx-auto overflow-hidden" style={{ maxWidth: '850px', minHeight: '1100px', borderRadius: '12px' }}>
            {/* Top Wave/Accent */}
            <div className="accent-bar" style={{ height: '12px', background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)' }}></div>

            <div className="p-5">
                {/* Header */}
                <div className="row align-items-center mb-5">
                    <div className="col-8">
                        <div className="d-flex align-items-center gap-3 mb-2">
                            <div className="emerald-logo p-2 rounded-circle shadow-sm" style={{ background: '#ecfdf5' }}>
                                <Award size={32} style={{ color: '#059669' }} />
                            </div>
                            <h2 className="fw-bold mb-0" style={{ color: '#064e3b' }}>{invoice.company?.companyName || "Premium Services"}</h2>
                        </div>
                        <p className="text-muted small ms-5 ps-3 mb-0">{invoice.company?.businessDescription || "Delivering excellence in every project."}</p>
                    </div>
                    <div className="col-4 text-end">
                        <span className="badge px-4 py-2 mb-2" style={{ backgroundColor: '#059669', color: 'white', borderRadius: '20px' }}>
                            {invoice.type === 'quotation' ? 'QUOTATION' : invoice.type === 'sales_order' ? 'SALES ORDER' : 'INVOICE'}
                        </span>
                        <h5 className="fw-bold mb-0">#{invoice.id}</h5>
                    </div>
                </div>

                {/* Client / Date Grid */}
                <div className="row g-4 mb-5">
                    <div className="col-6">
                        <div className="p-4 rounded-4" style={{ backgroundColor: '#f0fdf4', border: '1px solid #d1fae5' }}>
                            <h6 className="fw-bold text-uppercase small mb-3" style={{ color: '#059669', letterSpacing: '1px' }}>Bill To</h6>
                            <h5 className="fw-bold mb-1 text-dark">{invoice.customer?.name}</h5>
                            <p className="small text-muted mb-0">{invoice.customer?.email}</p>
                            <p className="small text-muted mb-0">{invoice.customer?.phone}</p>
                        </div>
                    </div>
                    <div className="col-6 d-flex flex-column justify-content-center px-4">
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted small fw-bold">DATED:</span>
                            <span className="fw-bold">{invoice.createdOn}</span>
                        </div>
                        <div className="d-flex justify-content-between">
                            <span className="text-muted small fw-bold">DUE BY:</span>
                            <span className="fw-bold" style={{ color: '#dc2626' }}>{invoice.dueDate || "N/A"}</span>
                        </div>
                    </div>
                </div>

                {/* Stylish Table */}
                <div className="mb-5 overflow-hidden rounded-4 shadow-sm border" style={{ borderColor: '#d1fae5' }}>
                    <table className="table table-borderless m-0">
                        <thead>
                            <tr style={{ backgroundColor: '#059669', color: 'white' }}>
                                <th className="py-3 ps-4">ITEM DESCRIPTION</th>
                                <th className="py-3 text-center">QUANTITY</th>
                                <th className="py-3 text-center">PRICE</th>
                                <th className="py-3 text-end pe-4">TOTAL</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoice.items?.map((item, index) => (
                                <tr key={index} className={index % 2 === 0 ? 'bg-white' : ''} style={{ backgroundColor: index % 2 !== 0 ? '#f9fafb' : '' }}>
                                    <td className="py-4 ps-4">
                                        <div className="fw-bold text-dark">{item.product}</div>
                                        <div className="small text-muted mt-1">Professional service fulfillment</div>
                                    </td>
                                    <td className="py-4 text-center align-middle">{item.quantity}</td>
                                    <td className="py-4 text-center align-middle">${item.rate.toFixed(2)}</td>
                                    <td className="py-4 text-end pe-4 align-middle fw-bold" style={{ color: '#059669' }}>${item.amount.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Totals Section */}
                <div className="row justify-content-end mb-5">
                    <div className="col-md-5">
                        <div className="p-4 rounded-4" style={{ backgroundColor: '#064e3b', color: 'white' }}>
                            <div className="d-flex justify-content-between mb-2 opacity-75">
                                <span>Subtotal</span>
                                <span>${totals.subtotal.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mt-3 pt-3 border-top border-secondary">
                                <h5 className="fw-bold mb-0">Total Due</h5>
                                <h3 className="fw-bold mb-0" style={{ color: '#34d399' }}>${invoice.amount.toFixed(2)}</h3>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Message */}
                <div className="text-center mt-5 pt-4">
                    <div className="d-inline-flex align-items-center gap-2 px-4 py-2 rounded-pill" style={{ backgroundColor: '#ecfdf5', color: '#059669' }}>
                        <Send size={16} />
                        <span className="small fw-bold">Payment accepted via Bank Transfer, PayPal or Credit Card.</span>
                    </div>
                    <p className="mt-4 small text-muted italic">{invoice.notes || "Thank you for choosing our premium services. We look forward to working with you again!"}</p>
                </div>
            </div>

            <style>{`
                .vibrant-emerald-template .rounded-4 { border-radius: 1rem !important; }
                .vibrant-emerald-template .italic { font-style: italic; }
            `}</style>
        </div>
    );
};

export default VibrantEmeraldTemplate;
