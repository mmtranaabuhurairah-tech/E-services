import React from 'react';
import { Mail, Phone, MapPin, FileText, Calendar, User, DollarSign, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';

const QuotationTemplate = ({ invoice, totals }) => {
    if (!invoice) return null;

    // Calculate validity date (30 days from creation)
    const validityDate = invoice.createdOn ?
        new Date(new Date(invoice.createdOn.split('/').reverse().join('-')).getTime() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-GB')
        : 'N/A';

    return (
        <div className="quotation-template bg-white text-dark shadow-lg mx-auto" style={{ maxWidth: '900px', minHeight: '1100px', fontFamily: "'Inter', sans-serif" }}>
            {/* Header with teal gradient */}
            <div className="position-relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)' }}>
                <div className="p-5 text-white position-relative" style={{ zIndex: 2 }}>
                    <div className="row align-items-center">
                        <div className="col-md-8">
                            <div className="d-flex align-items-center gap-3 mb-3">
                                <FileText size={48} className="text-white opacity-90" />
                                <div>
                                    <h1 className="display-5 fw-bold mb-0 text-uppercase" style={{ letterSpacing: '2px' }}>
                                        Quotation
                                    </h1>
                                    <p className="mb-0 opacity-75 small">Price Proposal Document</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 text-md-end">
                            <div className="bg-white bg-opacity-10 backdrop-blur rounded p-3">
                                <p className="small mb-1 opacity-75">Quote Number</p>
                                <h3 className="fw-bold mb-0">{invoice.id}</h3>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Decorative pattern */}
                <div className="position-absolute top-0 end-0 opacity-10" style={{ fontSize: '200px', zIndex: 1 }}>
                    <DollarSign />
                </div>
            </div>

            <div className="p-5">
                {/* Important Notice */}
                <div className="alert mb-4 border-0 rounded-3" style={{ background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)' }}>
                    <div className="d-flex align-items-center gap-3">
                        <Clock size={24} style={{ color: '#d97706' }} />
                        <div>
                            <p className="fw-bold mb-1" style={{ color: '#92400e' }}>Valid Until: {validityDate}</p>
                            <p className="small mb-0 text-muted">This quotation is valid for 30 days from the date of issue</p>
                        </div>
                    </div>
                </div>

                {/* Company & Customer Info Cards */}
                <div className="row g-4 mb-5">
                    {/* From Company */}
                    <div className="col-md-6">
                        <div className="border rounded-3 p-4 h-100" style={{ borderColor: '#0ea5e9', borderWidth: '2px' }}>
                            <div className="d-flex align-items-center gap-2 mb-3">
                                <div className="bg-gradient p-2 rounded" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)' }}>
                                    <FileText size={20} className="text-white" />
                                </div>
                                <h6 className="text-uppercase fw-bold mb-0 small" style={{ color: '#0ea5e9', letterSpacing: '1px' }}>Quotation From</h6>
                            </div>
                            <h5 className="fw-bold mb-3" style={{ color: '#2d3748' }}>{invoice.company?.companyName || "Mighty Media Tech"}</h5>
                            <div className="text-muted small">
                                <p className="mb-2 d-flex align-items-start gap-2">
                                    <MapPin size={16} className="mt-1 flex-shrink-0" style={{ color: '#0ea5e9' }} />
                                    <span>{invoice.company?.streetAddress || "123 Business Street"}, {invoice.company?.city || "NY"}</span>
                                </p>
                                <p className="mb-2 d-flex align-items-center gap-2">
                                    <Mail size={16} style={{ color: '#0ea5e9' }} />
                                    <span>{invoice.company?.email || "quotes@mightymedia.com"}</span>
                                </p>
                                <p className="mb-0 d-flex align-items-center gap-2">
                                    <Phone size={16} style={{ color: '#0ea5e9' }} />
                                    <span>{invoice.company?.phone || "+1 (555) 001-2233"}</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* To Customer */}
                    <div className="col-md-6">
                        <div className="border rounded-3 p-4 h-100" style={{ borderColor: '#06b6d4', borderWidth: '2px' }}>
                            <div className="d-flex align-items-center gap-2 mb-3">
                                <div className="bg-gradient p-2 rounded" style={{ background: 'linear-gradient(135deg, #06b6d4 0%, #0ea5e9 100%)' }}>
                                    <User size={20} className="text-white" />
                                </div>
                                <h6 className="text-uppercase fw-bold mb-0 small" style={{ color: '#06b6d4', letterSpacing: '1px' }}>Quotation To</h6>
                            </div>
                            <h5 className="fw-bold mb-3" style={{ color: '#2d3748' }}>{invoice.customer?.name}</h5>
                            <div className="text-muted small">
                                <p className="mb-2 d-flex align-items-center gap-2">
                                    <Mail size={16} style={{ color: '#06b6d4' }} />
                                    <span>{invoice.customer?.email}</span>
                                </p>
                                <p className="mb-2 d-flex align-items-center gap-2">
                                    <Phone size={16} style={{ color: '#06b6d4' }} />
                                    <span>{invoice.customer?.phone}</span>
                                </p>
                                <p className="mb-0 d-flex align-items-center gap-2">
                                    <Calendar size={16} style={{ color: '#06b6d4' }} />
                                    <span>Quote Date: {invoice.createdOn}</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quote Status Badge */}
                {invoice.status && (
                    <div className="mb-4 p-3 rounded-3" style={{ background: 'linear-gradient(135deg, #ecfeff 0%, #cffafe 100%)' }}>
                        <div className="d-flex align-items-center gap-3">
                            {invoice.status === 'accepted' ? (
                                <CheckCircle2 size={24} className="text-success" />
                            ) : (
                                <AlertCircle size={24} style={{ color: '#0ea5e9' }} />
                            )}
                            <div>
                                <p className="small text-muted mb-0">Quote Status</p>
                                <p className="fw-bold mb-0" style={{ color: invoice.status === 'accepted' ? '#10b981' : '#0ea5e9' }}>
                                    {invoice.status === 'accepted' ? 'Accepted' : invoice.status === 'sent' ? 'Awaiting Response' : 'Draft'}
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Items Table */}
                <div className="mb-5">
                    <h5 className="fw-bold mb-4 pb-2 border-bottom" style={{ color: '#2d3748' }}>Quoted Items & Services</h5>
                    <div className="table-responsive">
                        <table className="table table-hover">
                            <thead>
                                <tr style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)' }} className="text-white">
                                    <th className="py-3 px-3 border-0 text-uppercase small fw-bold">Description</th>
                                    <th className="py-3 text-center border-0 text-uppercase small fw-bold">Qty</th>
                                    <th className="py-3 text-end border-0 text-uppercase small fw-bold">Unit Price</th>
                                    <th className="py-3 text-end border-0 text-uppercase small fw-bold">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {invoice.items?.map((item, index) => (
                                    <tr key={index} className="border-bottom">
                                        <td className="py-4 px-3">
                                            <p className="fw-bold mb-0" style={{ color: '#2d3748' }}>{item.product}</p>
                                            {item.description && (
                                                <p className="small text-muted mb-0">{item.description}</p>
                                            )}
                                        </td>
                                        <td className="py-4 text-center">
                                            <span className="badge rounded-pill" style={{ background: '#ecfeff', color: '#0ea5e9' }}>
                                                {item.quantity}
                                            </span>
                                        </td>
                                        <td className="py-4 text-end text-muted">${item.rate.toFixed(2)}</td>
                                        <td className="py-4 text-end fw-bold" style={{ color: '#0ea5e9' }}>${item.amount.toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Totals & Terms */}
                <div className="row mt-5">
                    <div className="col-md-7">
                        <div className="pe-md-4">
                            <h6 className="fw-bold mb-3" style={{ color: '#2d3748' }}>Terms & Conditions</h6>
                            <div className="border-start ps-3 mb-4" style={{ borderColor: '#0ea5e9', borderWidth: '3px' }}>
                                <p className="text-muted mb-2">
                                    {invoice.notes || "This quotation is subject to our standard terms and conditions. Prices are valid for 30 days from the date of issue."}
                                </p>
                            </div>

                            <div className="p-3 rounded-3 mb-3" style={{ background: '#ecfeff' }}>
                                <p className="small fw-bold mb-2" style={{ color: '#0ea5e9' }}>Payment Terms:</p>
                                <ul className="small text-muted mb-0 ps-3">
                                    <li>50% advance payment required</li>
                                    <li>Balance due upon completion</li>
                                    <li>Payment via bank transfer or online</li>
                                </ul>
                            </div>

                            <div className="p-3 rounded-3" style={{ background: '#fef3c7' }}>
                                <p className="small fw-bold mb-2" style={{ color: '#d97706' }}>Important Notes:</p>
                                <p className="small mb-0" style={{ color: '#92400e' }}>
                                    Prices quoted are exclusive of taxes unless otherwise stated.
                                    Final pricing may vary based on specific requirements.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-5">
                        <div className="border rounded-3 p-4" style={{ background: 'linear-gradient(135deg, #ecfeff 0%, #cffafe 100%)' }}>
                            <div className="d-flex justify-content-between mb-3 pb-2 border-bottom">
                                <span className="text-muted">Subtotal:</span>
                                <span className="fw-semibold">${totals.subtotal.toFixed(2)}</span>
                            </div>
                            {totals.tax > 0 && (
                                <div className="d-flex justify-content-between mb-3 pb-2 border-bottom">
                                    <span className="text-muted">Tax:</span>
                                    <span className="fw-semibold">${totals.tax.toFixed(2)}</span>
                                </div>
                            )}
                            {totals.discount > 0 && (
                                <div className="d-flex justify-content-between mb-3 pb-2 border-bottom">
                                    <span className="text-muted">Discount:</span>
                                    <span className="fw-semibold text-success">-${totals.discount.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top" style={{ borderWidth: '2px', borderColor: '#0ea5e9' }}>
                                <span className="h5 fw-bold mb-0" style={{ color: '#2d3748' }}>Total Quote:</span>
                                <span className="h4 fw-bold mb-0" style={{ color: '#0ea5e9' }}>${invoice.amount.toFixed(2)}</span>
                            </div>

                            <div className="mt-3 p-2 rounded text-center" style={{ background: 'rgba(14, 165, 233, 0.1)' }}>
                                <p className="small fw-bold mb-0" style={{ color: '#0ea5e9' }}>
                                    Valid until {validityDate}
                                </p>
                            </div>
                        </div>

                        <div className="mt-3 p-3 rounded-3 text-center" style={{ background: '#f0fdf4', border: '2px solid #10b981' }}>
                            <p className="small fw-bold mb-1" style={{ color: '#10b981' }}>Ready to Proceed?</p>
                            <p className="small text-muted mb-0">Contact us to accept this quote</p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-5 pt-5 text-center border-top">
                    <div className="mb-4">
                        <p className="fw-bold mb-2" style={{ color: '#2d3748' }}>Authorized By</p>
                        {invoice.signatureUrl ? (
                            <img src={invoice.signatureUrl} alt="Signature" style={{ maxHeight: '60px' }} className="mt-2" />
                        ) : (
                            <div className="border-bottom d-inline-block px-5 py-3" style={{ borderColor: '#0ea5e9', borderWidth: '2px' }}>
                                <div style={{ height: '40px', width: '200px' }}></div>
                            </div>
                        )}
                    </div>
                    <p className="small text-muted opacity-75">
                        This quotation is computer-generated and valid without signature. For queries, please contact us.
                    </p>
                </div>
            </div>

            <style>{`
                .quotation-template .table-hover tbody tr:hover {
                    background-color: #ecfeff;
                }
                .quotation-template .backdrop-blur {
                    backdrop-filter: blur(10px);
                }
            `}</style>
        </div>
    );
};

export default QuotationTemplate;
