import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const ElegantLightTemplate = ({ invoice, totals }) => {
    if (!invoice) return null;

    return (
        <div className="elegant-light-template bg-white text-dark shadow-sm mx-auto" style={{ maxWidth: '850px', minHeight: '1100px', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
            <div className="p-5">
                {/* Minimal Header */}
                <div className="d-flex justify-content-between align-items-start mb-5 pb-4 border-bottom border-light">
                    <div>
                        <h2 className="fw-light text-secondary mb-1">
                            {invoice.type === 'quotation' ? 'QUOTATION' : invoice.type === 'sales_order' ? 'SALES ORDER' : 'INVOICE'}
                        </h2>
                        <h4 className="fw-bold text-dark">{invoice.company?.companyName || "Mighty Media Tech"}</h4>
                    </div>
                    <div className="text-end">
                        <div className="mb-2">
                            <span className="text-muted small text-uppercase fw-bold">
                                {invoice.type === 'quotation' ? 'Quotation' : invoice.type === 'sales_order' ? 'Order' : 'Invoice'} Number
                            </span>
                            <p className="mb-0 fw-bold">{invoice.id}</p>
                        </div>
                        <div>
                            <span className="text-muted small text-uppercase fw-bold">Date Issued</span>
                            <p className="mb-0 fw-bold">{invoice.createdOn}</p>
                        </div>
                    </div>
                </div>

                {/* Billing Info */}
                <div className="row mb-5">
                    <div className="col-6">
                        <h6 className="text-muted small text-uppercase fw-bold mb-3">Bill To</h6>
                        <h5 className="fw-bold mb-1">{invoice.customer?.name}</h5>
                        <p className="text-muted small mb-1">{invoice.customer?.email}</p>
                        <p className="text-muted small mb-1">{invoice.customer?.phone}</p>
                        <p className="text-muted small mb-0">{invoice.customer?.address}</p>
                    </div>
                    <div className="col-6 text-end">
                        <h6 className="text-muted small text-uppercase fw-bold mb-3">From</h6>
                        <h5 className="fw-bold mb-1">{invoice.company?.companyName || "Mighty Media Tech"}</h5>
                        <p className="text-muted small mb-1">{invoice.company?.email || "billing@mightymedia.com"}</p>
                        <p className="text-muted small mb-0">{invoice.company?.streetAddress || "123 Business Street, NY"}</p>
                    </div>
                </div>

                {/* Simple Table */}
                <table className="table table-sm custom-elegant-table mb-5">
                    <thead>
                        <tr>
                            <th className="border-0 bg-light text-muted small py-3 px-3">DESCRIPTION</th>
                            <th className="border-0 bg-light text-muted small py-3 text-center">QTY</th>
                            <th className="border-0 bg-light text-muted small py-3 text-end">PRICE</th>
                            <th className="border-0 bg-light text-muted small py-3 text-end px-3">TOTAL</th>
                        </tr>
                    </thead>
                    <tbody>
                        {invoice.items?.map((item, index) => (
                            <tr key={index} className="border-bottom border-light">
                                <td className="py-3 px-3 fw-medium text-dark">{item.product}</td>
                                <td className="py-3 text-center text-secondary">{item.quantity}</td>
                                <td className="py-3 text-end text-secondary">${item.rate.toFixed(2)}</td>
                                <td className="py-3 text-end fw-bold text-dark px-3">${item.amount.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Totals Section */}
                <div className="row justify-content-end mb-5">
                    <div className="col-md-5">
                        <div className="d-flex justify-content-between py-2 border-bottom border-light">
                            <span className="text-muted small">SUBTOTAL</span>
                            <span className="fw-medium">${totals.subtotal.toFixed(2)}</span>
                        </div>
                        {totals.tax > 0 && (
                            <div className="d-flex justify-content-between py-2 border-bottom border-light">
                                <span className="text-muted small">TAX</span>
                                <span className="fw-medium">${totals.tax.toFixed(2)}</span>
                            </div>
                        )}
                        <div className="d-flex justify-content-between py-3">
                            <span className="fw-bold text-dark">GRAND TOTAL</span>
                            <span className="h4 fw-bold text-primary mb-0">${invoice.amount.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Elegant Footer */}
                <div className="mt-auto pt-5">
                    <div className="row align-items-end">
                        <div className="col-md-7">
                            <h6 className="text-muted small text-uppercase fw-bold mb-2">Terms & Notes</h6>
                            <p className="small text-muted" style={{ lineHeight: '1.6' }}>{invoice.notes || "All payments should be made within 15 days of receiving this invoice. For queries, contact our support team."}</p>
                        </div>
                        <div className="col-md-5 text-end">
                            <div className="d-inline-block border-top pt-2 px-4">
                                <p className="small text-muted mb-0">Authorized Signature</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .elegant-light-template {
                    border-top: 10px solid #cbd5e1;
                }
                .custom-elegant-table th {
                    letter-spacing: 0.05em;
                }
            `}</style>
        </div>
    );
};

export default ElegantLightTemplate;
