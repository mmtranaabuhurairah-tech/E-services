import React from 'react';
import { Truck, MapPin, Mail, Phone, Calendar, User, ShoppingBag, ShieldCheck } from 'lucide-react';

const ModernChallanTemplate = ({ invoice, totals }) => {
    if (!invoice) return null;

    return (
        <div className="modern-challan-template bg-white text-dark shadow-lg mx-auto" style={{ maxWidth: '900px', minHeight: '1100px', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <div className="p-0">
                {/* Modern Side Header Layout */}
                <div className="row g-0">
                    <div className="col-md-9 p-5">
                        <div className="d-flex align-items-center gap-3 mb-4">
                            <div className="p-3 bg-primary rounded-4 shadow-lg shadow-primary">
                                <Truck size={36} className="text-white" />
                            </div>
                            <div>
                                <h1 className="h2 fw-extrabold mb-0 text-dark">DELIVERY CHALLAN</h1>
                                <p className="text-muted small uppercase fw-bold ls-wide">Digital Shipment Records</p>
                            </div>
                        </div>

                        <div className="row mt-5">
                            <div className="col-md-6">
                                <h6 className="text-muted small fw-bold text-uppercase mb-3">Ship From</h6>
                                <h5 className="fw-bold mb-1">{invoice.company?.companyName || "MMT Logistics"}</h5>
                                <div className="text-muted small pe-4">
                                    <p className="mb-1">{invoice.company?.streetAddress}</p>
                                    <p className="mb-1">{invoice.company?.city}, {invoice.company?.state}</p>
                                    <p className="mb-0">{invoice.company?.phone}</p>
                                </div>
                            </div>
                            <div className="col-md-6 border-start ps-4">
                                <h6 className="text-muted small fw-bold text-uppercase mb-3">Destination</h6>
                                <h5 className="fw-bold mb-1">{invoice.customer?.name}</h5>
                                <div className="text-muted small">
                                    <p className="mb-1">{invoice.customer?.email}</p>
                                    <p className="mb-1"><strong>Date:</strong> {invoice.createdOn}</p>
                                    <p className="mb-0"><strong>Status:</strong> <span className="text-primary fw-bold">{invoice.status?.toUpperCase()}</span></p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3 bg-primary bg-opacity-5 p-5 d-flex flex-column justify-content-center text-center border-start border-light">
                        <div className="mb-4">
                            <label className="text-muted small fw-bold text-uppercase d-block mb-1">Challan #</label>
                            <h4 className="fw-extrabold text-primary">{invoice.challanNumber || invoice.number}</h4>
                        </div>
                        <div className="mb-0">
                            <label className="text-muted small fw-bold text-uppercase d-block mb-1">Due Delivery</label>
                            <h6 className="fw-bold text-dark">{invoice.dueDate ? new Date(invoice.dueDate).toLocaleDateString() : 'N/A'}</h6>
                        </div>
                    </div>
                </div>

                <div className="px-5 pb-5">
                    {/* Items Grid */}
                    <div className="mt-4">
                        <div className="bg-dark rounded-4 p-4 text-white mb-4 d-flex align-items-center gap-2 shadow-sm">
                            <ShoppingBag size={20} />
                            <h6 className="mb-0 fw-bold">Package Contents / Items Data</h6>
                        </div>

                        <div className="table-responsive">
                            <table className="table table-hover align-middle border-0">
                                <thead>
                                    <tr className="bg-light">
                                        <th className="py-3 px-4 border-0 rounded-start-4 text-muted small fw-bold text-uppercase">Item Desc</th>
                                        <th className="py-3 border-0 text-muted small fw-bold text-uppercase text-center">Qty</th>
                                        <th className="py-3 px-4 border-0 rounded-end-4 text-muted small fw-bold text-uppercase text-end">Packaging</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {invoice.items?.map((item, idx) => (
                                        <tr key={idx} className="border-0">
                                            <td className="py-4 px-4 border-0">
                                                <div className="fw-bold text-dark">{item.product}</div>
                                                <div className="small text-muted">SKU: CH-{item.id}</div>
                                            </td>
                                            <td className="py-4 border-0 text-center">
                                                <div className="d-inline-block bg-primary bg-opacity-10 text-primary fw-bold px-3 py-1 rounded-pill">
                                                    {item.quantity}
                                                </div>
                                            </td>
                                            <td className="py-4 px-4 border-0 text-end text-muted font-monospace">{item.unit || 'Units'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Security & Verification */}
                    <div className="row mt-5 g-4">
                        <div className="col-md-12">
                            <div className="bg-success bg-opacity-5 border border-success border-opacity-25 rounded-4 p-4 d-flex align-items-center gap-4">
                                <div className="p-3 bg-success rounded-circle">
                                    <ShieldCheck size={28} className="text-white" />
                                </div>
                                <div>
                                    <h6 className="fw-bold text-success mb-1">Quality Guaranteed Delivery</h6>
                                    <p className="small text-muted mb-0">All items listed above have been verified for quantity and quality before dispatch. Please check the integrity of the seal upon receiving.</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 mt-5">
                            <label className="text-muted small fw-bold text-uppercase d-block mb-4">Receiver Confirmation</label>
                            <div className="p-5 border border-dashed rounded-4 text-center">
                                <p className="text-muted small opacity-50">Sign Here</p>
                            </div>
                        </div>
                        <div className="col-md-6 mt-5">
                            <label className="text-muted small fw-bold text-uppercase d-block mb-4">Dispatcher Signature</label>
                            <div className="p-5 bg-light rounded-4 text-center position-relative">
                                {invoice.signatureUrl ? (
                                    <img src={invoice.signatureUrl} alt="Sign" style={{ maxHeight: '80px' }} />
                                ) : (
                                    <p className="text-muted small opacity-50">Authorized Signature</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Brand Footer */}
                    <div className="mt-5 pt-5 d-flex justify-content-between align-items-center text-muted border-top border-light">
                        <div className="small">Page 1 of 1</div>
                        <div className="small fw-bold">{invoice.company?.companyName}</div>
                        <div className="small italic font-monospace">#{invoice.challanNumber || invoice.number}</div>
                    </div>
                </div>
            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
                .modern-challan-template {
                    font-family: 'Plus Jakarta Sans', sans-serif;
                }
                .ls-wide { letter-spacing: 0.1em; }
                .fw-extrabold { font-weight: 800; }
            `}</style>
        </div>
    );
};

export default ModernChallanTemplate;
