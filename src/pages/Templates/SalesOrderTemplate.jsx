import React from 'react';
import { Mail, Phone, MapPin, Package, Calendar, User, FileText, Truck, CheckCircle } from 'lucide-react';

const SalesOrderTemplate = ({ invoice, totals }) => {
    if (!invoice) return null;

    return (
        <div className="sales-order-template bg-white text-dark shadow-lg mx-auto" style={{ maxWidth: '900px', minHeight: '1100px', fontFamily: "'Inter', sans-serif" }}>
            {/* Header with gradient */}
            <div className="position-relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                <div className="p-5 text-white position-relative" style={{ zIndex: 2 }}>
                    <div className="row align-items-center">
                        <div className="col-md-8">
                            <div className="d-flex align-items-center gap-3 mb-3">
                                <Package size={48} className="text-white opacity-90" />
                                <div>
                                    <h1 className="display-5 fw-bold mb-0 text-uppercase" style={{ letterSpacing: '2px' }}>
                                        Sales Order
                                    </h1>
                                    <p className="mb-0 opacity-75 small">Professional Order Document</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 text-md-end">
                            <div className="bg-white bg-opacity-10 backdrop-blur rounded p-3">
                                <p className="small mb-1 opacity-75">Order Number</p>
                                <h3 className="fw-bold mb-0">{invoice.id}</h3>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Decorative pattern */}
                <div className="position-absolute top-0 end-0 opacity-10" style={{ fontSize: '200px', zIndex: 1 }}>
                    <Package />
                </div>
            </div>

            <div className="p-5">
                {/* Company & Customer Info Cards */}
                <div className="row g-4 mb-5">
                    {/* From Company */}
                    <div className="col-md-6">
                        <div className="border rounded-3 p-4 h-100" style={{ borderColor: '#667eea', borderWidth: '2px' }}>
                            <div className="d-flex align-items-center gap-2 mb-3">
                                <div className="bg-gradient p-2 rounded" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                                    <FileText size={20} className="text-white" />
                                </div>
                                <h6 className="text-uppercase fw-bold mb-0 small" style={{ color: '#667eea', letterSpacing: '1px' }}>From</h6>
                            </div>
                            <h5 className="fw-bold mb-3" style={{ color: '#2d3748' }}>{invoice.company?.companyName || "Mighty Media Tech"}</h5>
                            <div className="text-muted small">
                                <p className="mb-2 d-flex align-items-start gap-2">
                                    <MapPin size={16} className="mt-1 flex-shrink-0" style={{ color: '#667eea' }} />
                                    <span>{invoice.company?.streetAddress || "123 Business Street"}, {invoice.company?.city || "NY"}</span>
                                </p>
                                <p className="mb-2 d-flex align-items-center gap-2">
                                    <Mail size={16} style={{ color: '#667eea' }} />
                                    <span>{invoice.company?.email || "sales@mightymedia.com"}</span>
                                </p>
                                <p className="mb-0 d-flex align-items-center gap-2">
                                    <Phone size={16} style={{ color: '#667eea' }} />
                                    <span>{invoice.company?.phone || "+1 (555) 001-2233"}</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* To Customer */}
                    <div className="col-md-6">
                        <div className="border rounded-3 p-4 h-100" style={{ borderColor: '#764ba2', borderWidth: '2px' }}>
                            <div className="d-flex align-items-center gap-2 mb-3">
                                <div className="bg-gradient p-2 rounded" style={{ background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)' }}>
                                    <User size={20} className="text-white" />
                                </div>
                                <h6 className="text-uppercase fw-bold mb-0 small" style={{ color: '#764ba2', letterSpacing: '1px' }}>To</h6>
                            </div>
                            <h5 className="fw-bold mb-3" style={{ color: '#2d3748' }}>{invoice.customer?.name}</h5>
                            <div className="text-muted small">
                                <p className="mb-2 d-flex align-items-center gap-2">
                                    <Mail size={16} style={{ color: '#764ba2' }} />
                                    <span>{invoice.customer?.email}</span>
                                </p>
                                <p className="mb-2 d-flex align-items-center gap-2">
                                    <Phone size={16} style={{ color: '#764ba2' }} />
                                    <span>{invoice.customer?.phone}</span>
                                </p>
                                <p className="mb-0 d-flex align-items-center gap-2">
                                    <Calendar size={16} style={{ color: '#764ba2' }} />
                                    <span>Order Date: {invoice.createdOn}</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Order Status Badge */}
                <div className="mb-4 p-3 rounded-3" style={{ background: 'linear-gradient(135deg, #f0f4ff 0%, #f8f0ff 100%)' }}>
                    <div className="d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center gap-3">
                            <Truck size={24} style={{ color: '#667eea' }} />
                            <div>
                                <p className="small text-muted mb-0">Order Status</p>
                                <p className="fw-bold mb-0" style={{ color: '#667eea' }}>
                                    {invoice.status === 'delivered' ? 'Delivered' : invoice.status === 'confirmed' ? 'Confirmed' : 'Pending'}
                                </p>
                            </div>
                        </div>
                        {invoice.status === 'delivered' && (
                            <CheckCircle size={32} className="text-success" />
                        )}
                    </div>
                </div>

                {/* Items Table */}
                <div className="mb-5">
                    <h5 className="fw-bold mb-4 pb-2 border-bottom" style={{ color: '#2d3748' }}>Order Items</h5>
                    <div className="table-responsive">
                        <table className="table table-hover">
                            <thead>
                                <tr style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }} className="text-white">
                                    <th className="py-3 px-3 border-0 text-uppercase small fw-bold">Item Description</th>
                                    <th className="py-3 text-center border-0 text-uppercase small fw-bold">Quantity</th>
                                    <th className="py-3 text-end border-0 text-uppercase small fw-bold">Unit Price</th>
                                    <th className="py-3 text-end border-0 text-uppercase small fw-bold">Amount</th>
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
                                            <span className="badge rounded-pill" style={{ background: '#f0f4ff', color: '#667eea' }}>
                                                {item.quantity}
                                            </span>
                                        </td>
                                        <td className="py-4 text-end text-muted">${item.rate.toFixed(2)}</td>
                                        <td className="py-4 text-end fw-bold" style={{ color: '#667eea' }}>${item.amount.toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Totals & Notes */}
                <div className="row mt-5">
                    <div className="col-md-7">
                        <div className="pe-md-4">
                            <h6 className="fw-bold mb-3" style={{ color: '#2d3748' }}>Order Notes</h6>
                            <div className="border-start ps-3" style={{ borderColor: '#667eea', borderWidth: '3px' }}>
                                <p className="text-muted mb-0">
                                    {invoice.notes || "Thank you for your order. Items will be processed and shipped according to the agreed terms."}
                                </p>
                            </div>

                            <div className="mt-4 p-3 rounded-3" style={{ background: '#f0f4ff' }}>
                                <p className="small fw-bold mb-2" style={{ color: '#667eea' }}>Delivery Information:</p>
                                <p className="small text-muted mb-0">
                                    Standard delivery within 5-7 business days. Express shipping available upon request.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-5">
                        <div className="border rounded-3 p-4" style={{ background: 'linear-gradient(135deg, #f0f4ff 0%, #f8f0ff 100%)' }}>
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
                                    <span className="fw-semibold text-danger">-${totals.discount.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top" style={{ borderWidth: '2px', borderColor: '#667eea' }}>
                                <span className="h5 fw-bold mb-0" style={{ color: '#2d3748' }}>Total Amount:</span>
                                <span className="h4 fw-bold mb-0" style={{ color: '#667eea' }}>${invoice.amount.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-5 pt-5 text-center border-top">
                    <div className="mb-4">
                        <p className="fw-bold mb-2" style={{ color: '#2d3748' }}>Authorized Signature</p>
                        {invoice.signatureUrl ? (
                            <img src={invoice.signatureUrl} alt="Signature" style={{ maxHeight: '60px' }} className="mt-2" />
                        ) : (
                            <div className="border-bottom d-inline-block px-5 py-3" style={{ borderColor: '#667eea', borderWidth: '2px' }}>
                                <div style={{ height: '40px', width: '200px' }}></div>
                            </div>
                        )}
                    </div>
                    <p className="small text-muted opacity-75">
                        This is a computer-generated sales order document. No signature is required for validity.
                    </p>
                </div>
            </div>

            <style>{`
                .sales-order-template .table-hover tbody tr:hover {
                    background-color: #f0f4ff;
                }
                .sales-order-template .backdrop-blur {
                    backdrop-filter: blur(10px);
                }
            `}</style>
        </div>
    );
};

export default SalesOrderTemplate;
