import React from 'react';
import { Cpu, CheckCircle } from 'lucide-react';

const GridTechTemplate = ({ invoice, totals }) => {
    if (!invoice) return null;

    return (
        <div className="grid-tech-template bg-white text-dark shadow-sm mx-auto" style={{ maxWidth: '850px', minHeight: '1100px', fontFamily: "'Fira Code', monospace, sans-serif" }}>
            <div className="p-0">
                {/* Tech Header Banner */}
                <div className="bg-dark p-5 d-flex justify-content-between align-items-center text-white">
                    <div>
                        <div className="d-flex align-items-center gap-3 mb-2">
                            <div className="bg-primary p-2 rounded shadow">
                                <Cpu size={32} className="text-white" />
                            </div>
                            <h3 className="fw-bold mb-0">{invoice.company?.companyName || "MMT SOLUTIONS"}</h3>
                        </div>
                        <p className="small opacity-50 mb-0">{invoice.company?.tradeName || "SYSTEMS & SERVICES"}</p>
                    </div>
                    <div className="text-end">
                        <h1 className="fw-bold m-0" style={{ fontSize: '3rem', opacity: '0.2' }}>
                            #{invoice.type === 'quotation' ? 'QUT' : invoice.type === 'sales_order' ? 'SO' : 'INV'}
                        </h1>
                        <h4 className="fw-bold text-primary">{invoice.id}</h4>
                    </div>
                </div>

                <div className="p-5">
                    {/* Grid Layout for Info */}
                    <div className="row g-0 border rounded overflow-hidden mb-5 shadow-sm">
                        <div className="col-4 border-end p-4 bg-light">
                            <div className="mb-4">
                                <span className="badge bg-primary mb-2">CLIENT</span>
                                <h6 className="fw-bold mb-1">{invoice.customer?.name}</h6>
                                <p className="text-muted small mb-0">{invoice.customer?.email}</p>
                            </div>
                            <div>
                                <span className="badge bg-secondary mb-2">DATE</span>
                                <h6 className="fw-bold mb-0">{invoice.createdOn}</h6>
                            </div>
                        </div>
                        <div className="col-8 p-4 d-flex flex-column justify-content-between">
                            <div>
                                <span className="small fw-bold text-muted text-uppercase mb-2 d-block">Project Description</span>
                                <p className="text-dark small">{invoice.notes || "High-performance technical services and systems implementation."}</p>
                            </div>
                            <div className="d-flex gap-4 border-top pt-3">
                                <div>
                                    <span className="small text-muted d-block">Status</span>
                                    <span className="text-success fw-bold d-flex align-items-center gap-1">
                                        <CheckCircle size={14} /> ACTIVE
                                    </span>
                                </div>
                                {invoice.dueDate && (
                                    <div>
                                        <span className="small text-muted d-block">Valid Until</span>
                                        <span className="text-danger fw-bold">{invoice.dueDate}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Minimalist Grid Table */}
                    <div className="mb-5">
                        <div className="row g-0 py-2 border-bottom-2 border-dark mb-1">
                            <div className="col-7 fw-bold small text-muted">COMPONENT / SERVICE</div>
                            <div className="col-1 text-center fw-bold small text-muted">QTY</div>
                            <div className="col-2 text-end fw-bold small text-muted">RATE</div>
                            <div className="col-2 text-end fw-bold small text-muted">SUBTOTAL</div>
                        </div>
                        {invoice.items?.map((item, index) => (
                            <div key={index} className="row g-0 py-3 border-bottom align-items-center hover-bg">
                                <div className="col-7 fw-bold text-dark">{item.product}</div>
                                <div className="col-1 text-center font-monospace">{item.quantity}</div>
                                <div className="col-2 text-end text-muted font-monospace">${item.rate.toFixed(2)}</div>
                                <div className="col-2 text-end fw-bold text-primary font-monospace">${item.amount.toFixed(2)}</div>
                            </div>
                        ))}
                    </div>

                    {/* Summary Boxes */}
                    <div className="row justify-content-end">
                        <div className="col-md-5">
                            <div className="p-4 bg-dark text-white rounded shadow">
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="small opacity-50 uppercase">Subtotal</span>
                                    <span className="fw-bold">${totals.subtotal.toFixed(2)}</span>
                                </div>
                                <div className="d-flex justify-content-between mb-3 border-top border-secondary pt-2 mt-2">
                                    <span className="fw-bold text-primary">GRAND TOTAL</span>
                                    <span className="h4 fw-bold text-primary mb-0">${invoice.amount.toFixed(2)}</span>
                                </div>
                                <p className="small opacity-50 mt-4 mb-0 text-center uppercase tracking-widest" style={{ fontSize: '10px' }}>Secure Digital Invoice</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .grid-tech-template .hover-bg:hover { background: #fcfcfc; }
                .grid-tech-template .font-monospace { font-family: 'Courier New', Courier, monospace; }
                .grid-tech-template .bg-primary { background-color: #0d6efd !important; }
                .grid-tech-template .text-primary { color: #0d6efd !important; }
                .grid-tech-template .tracking-widest { letter-spacing: 2px; }
            `}</style>
        </div>
    );
};

export default GridTechTemplate;
