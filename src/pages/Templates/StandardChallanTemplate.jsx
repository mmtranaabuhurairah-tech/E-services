import React from 'react';
import { Mail, Phone, MapPin, Truck, Calendar, User, FileText, CheckCircle, Package } from 'lucide-react';

const StandardChallanTemplate = ({ invoice, totals }) => {
    if (!invoice) return null;

    return (
        <div className="delivery-challan-template bg-white text-dark shadow-lg mx-auto" style={{ maxWidth: '900px', minHeight: '1100px', fontFamily: "'Inter', sans-serif" }}>
            {/* Header with gradient */}
            <div className="position-relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)' }}>
                <div className="p-5 text-white position-relative" style={{ zIndex: 2 }}>
                    <div className="row align-items-center">
                        <div className="col-md-8">
                            <div className="d-flex align-items-center gap-3 mb-3">
                                <div className="bg-white bg-opacity-20 p-3 rounded-circle">
                                    <Truck size={40} className="text-white" />
                                </div>
                                <div>
                                    <h1 className="display-6 fw-bold mb-0 text-uppercase" style={{ letterSpacing: '2px' }}>
                                        Delivery Challan
                                    </h1>
                                    <p className="mb-0 opacity-75 small">Logistic & Shipment Document</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 text-md-end">
                            <div className="bg-white bg-opacity-10 backdrop-blur rounded p-3 text-start text-md-end">
                                <p className="small mb-1 opacity-75">Challan Number</p>
                                <h3 className="fw-bold mb-0">{invoice.challanNumber || invoice.number}</h3>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Decorative Pattern */}
                <div className="position-absolute top-0 end-0 opacity-10" style={{ fontSize: '200px', zIndex: 1, transform: 'translate(20%, -20%) rotate(-15deg)' }}>
                    <Truck />
                </div>
            </div>

            <div className="p-5">
                {/* Info Cards */}
                <div className="row g-4 mb-5">
                    {/* From Section */}
                    <div className="col-md-6">
                        <div className="border rounded-4 p-4 h-100 bg-light bg-opacity-50">
                            <div className="d-flex align-items-center gap-2 mb-3">
                                <div className="bg-dark p-2 rounded-3">
                                    <FileText size={18} className="text-white" />
                                </div>
                                <h6 className="text-uppercase fw-bold mb-0 small text-muted" style={{ letterSpacing: '1px' }}>Sender / Vendor</h6>
                            </div>
                            <h5 className="fw-bold mb-3">{invoice.company?.companyName || "Mighty Media Tech"}</h5>
                            <div className="text-muted small">
                                <p className="mb-2 d-flex align-items-start gap-2">
                                    <MapPin size={16} className="mt-1 flex-shrink-0 text-dark" />
                                    <span>{invoice.company?.streetAddress || "Business Street"}, {invoice.company?.city || "City"}</span>
                                </p>
                                <p className="mb-0 d-flex align-items-center gap-2">
                                    <Phone size={16} className="text-dark" />
                                    <span>{invoice.company?.phone || "+92 300 1234567"}</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* To Section */}
                    <div className="col-md-6">
                        <div className="border rounded-4 p-4 h-100 border-primary border-opacity-25" style={{ background: '#f8fafc' }}>
                            <div className="d-flex align-items-center gap-2 mb-3">
                                <div className="bg-primary p-2 rounded-3">
                                    <User size={18} className="text-white" />
                                </div>
                                <h6 className="text-uppercase fw-bold mb-0 small text-primary" style={{ letterSpacing: '1px' }}>Receiver / Ship To</h6>
                            </div>
                            <h5 className="fw-bold mb-3 text-dark">{invoice.customer?.name}</h5>
                            <div className="text-muted small">
                                <p className="mb-2"><strong>Email:</strong> {invoice.customer?.email}</p>
                                <p className="mb-2"><strong>Phone:</strong> {invoice.customer?.phone || "N/A"}</p>
                                <p className="mb-0 d-flex align-items-center gap-2">
                                    <Calendar size={16} className="text-primary" />
                                    <span>Date: {invoice.createdOn}</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Delivery Notice */}
                <div className="mb-4 p-4 rounded-4 d-flex align-items-center justify-content-between" style={{ background: 'linear-gradient(to right, #f1f5f9, #ffffff)', border: '1px solid #e2e8f0' }}>
                    <div className="d-flex align-items-center gap-3">
                        <div className="p-3 bg-white rounded-circle shadow-sm">
                            <Truck size={24} className="text-primary" />
                        </div>
                        <div>
                            <p className="small text-muted mb-0 uppercase fw-bold">Shipment Status</p>
                            <p className="h6 mb-0 fw-bold">{invoice.status?.toUpperCase() || 'SHIPPED'}</p>
                        </div>
                    </div>
                    {invoice.dueDate && (
                        <div className="text-end">
                            <p className="small text-muted mb-0 uppercase fw-bold">Exp. Delivery</p>
                            <p className="h6 mb-0 fw-bold">{new Date(invoice.dueDate).toLocaleDateString('en-GB')}</p>
                        </div>
                    )}
                </div>

                {/* Items Table */}
                <div className="mb-5">
                    <div className="table-responsive rounded-4 overflow-hidden border">
                        <table className="table mb-0">
                            <thead className="bg-dark text-white">
                                <tr>
                                    <th className="py-3 px-4 border-0 text-uppercase small fw-bold">#</th>
                                    <th className="py-3 px-4 border-0 text-uppercase small fw-bold">Description of Goods</th>
                                    <th className="py-3 px-4 text-center border-0 text-uppercase small fw-bold">Quantity</th>
                                    <th className="py-3 px-4 text-center border-0 text-uppercase small fw-bold">Unit</th>
                                </tr>
                            </thead>
                            <tbody>
                                {invoice.items?.map((item, index) => (
                                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-light bg-opacity-50'}>
                                        <td className="py-4 px-4 text-muted small">{index + 1}</td>
                                        <td className="py-4 px-4">
                                            <p className="fw-bold mb-0 text-dark">{item.product}</p>
                                            <p className="small text-muted mb-0">{item.description || 'Verified Quality Product'}</p>
                                        </td>
                                        <td className="py-4 px-4 text-center">
                                            <span className="h6 fw-bold mb-0">{item.quantity}</span>
                                        </td>
                                        <td className="py-4 px-4 text-center text-muted">{item.unit || 'pcs'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Footer Section */}
                <div className="row mt-5">
                    <div className="col-md-7">
                        <div className="p-4 rounded-4 bg-light border border-dashed">
                            <h6 className="fw-bold mb-2 d-flex align-items-center gap-2">
                                <Package size={18} /> Delivery Notes
                            </h6>
                            <p className="small text-muted mb-0">
                                {invoice.notes || "Goods received in good condition. Any shortage or damage must be reported immediately at the time of delivery."}
                            </p>
                        </div>
                        <div className="mt-3">
                            <h6 className="fw-bold mb-2 small text-muted text-uppercase">Terms & Conditions</h6>
                            <p className="small text-muted" style={{ fontSize: '10px' }}>
                                {invoice.terms || "1. All goods remain property of vendor until fully paid. 2. Company is not responsible for any damage after delivery confirmation. 3. Subject to jurisdiction of local courts only."}
                            </p>
                        </div>
                    </div>
                    <div className="col-md-5">
                        <div className="d-flex flex-column h-100 justify-content-between">
                            <div className="border-bottom pb-5 mt-4 text-center">
                                <div style={{ height: '60px' }}>
                                    {invoice.signatureUrl && <img src={invoice.signatureUrl} alt="Signature" style={{ maxHeight: '60px' }} />}
                                </div>
                                <div className="border-top pt-2 mt-2">
                                    <p className="fw-bold mb-0 small">Authorized Signatory</p>
                                    <p className="small text-muted mb-0">{invoice.signatureName || invoice.company?.companyName}</p>
                                </div>
                            </div>
                            <div className="border-bottom pb-5 mt-5 text-center">
                                <div style={{ height: '60px' }}></div>
                                <div className="border-top pt-2">
                                    <p className="fw-bold mb-0 small">Receiver's Signature / Stamp</p>
                                    <p className="small text-muted mb-0">Confirmation of goods received</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-5 pt-4 text-center border-top">
                    <p className="small text-muted italic">This Delivery Challan is for evidence of delivery and does not constitute a legal invoice.</p>
                </div>
            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
                .delivery-challan-template {
                    font-family: 'Inter', sans-serif;
                }
                .backdrop-blur {
                    backdrop-filter: blur(8px);
                }
            `}</style>
        </div>
    );
};

export default StandardChallanTemplate;
