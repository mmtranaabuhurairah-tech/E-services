import React from 'react';

const ClassicRetroTemplate = ({ invoice, totals }) => {
    if (!invoice) return null;

    return (
        <div className="classic-retro-template bg-white text-dark shadow-sm mx-auto border-double" style={{ maxWidth: '850px', minHeight: '1100px', padding: '60px', border: '15px solid #f8f9fa' }}>
            <div className="border border-dark p-4 h-100 d-flex flex-column" style={{ borderStyle: 'double', borderWidth: '4px' }}>
                {/* Vintage Header */}
                <div className="text-center mb-5 mt-3">
                    <h1 className="display-5 fw-bold text-dark mb-1" style={{ letterSpacing: '8px', borderBottom: '2px solid black', display: 'inline-block', paddingBottom: '10px' }}>
                        {invoice.type === 'quotation' ? 'QUOTATION' : invoice.type === 'sales_order' ? 'SALES ORDER' : 'INVOICE'}
                    </h1>
                    <div className="mt-4">
                        <h3 className="fw-bold mb-0 text-uppercase" style={{ letterSpacing: '4px' }}>{invoice.company?.companyName || "Mighty Media Tech"}</h3>
                        <p className="small text-muted mb-0">{invoice.company?.streetAddress || "123 Business Street, NY"}</p>
                        <p className="small text-muted">{invoice.company?.phone || "+1 234 567 890"}</p>
                    </div>
                </div>

                {/* Info Block */}
                <div className="row mb-5 py-3 border-bottom border-top border-dark">
                    <div className="col-4 border-end border-dark">
                        <span className="small fw-bold text-muted">
                            {invoice.type === 'quotation' ? 'QUOTATION' : invoice.type === 'sales_order' ? 'ORDER' : 'INVOICE'} NO.
                        </span>
                        <h5 className="fw-bold mb-0">{invoice.id}</h5>
                    </div>
                    <div className="col-4 border-end border-dark">
                        <span className="small fw-bold text-muted">DATE</span>
                        <h5 className="fw-bold mb-0">{invoice.createdOn}</h5>
                    </div>
                    <div className="col-4">
                        <span className="small fw-bold text-muted">CUSTOMER</span>
                        <h5 className="fw-bold mb-0 text-truncate">{invoice.customer?.name}</h5>
                    </div>
                </div>

                {/* Classic Table */}
                <div className="flex-grow-1">
                    <table className="table table-bordered border-dark mt-4">
                        <thead className="bg-dark text-white">
                            <tr>
                                <th className="py-2 text-center" style={{ width: '60px' }}>S#</th>
                                <th className="py-2">DESCRIPTION OF SERVICES</th>
                                <th className="py-2 text-center" style={{ width: '80px' }}>QTY</th>
                                <th className="py-2 text-end" style={{ width: '150px' }}>AMOUNT</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoice.items?.map((item, index) => (
                                <tr key={index}>
                                    <td className="py-3 text-center fw-bold">{index + 1}</td>
                                    <td className="py-3 px-3 fw-medium">{item.product}</td>
                                    <td className="py-3 text-center">{item.quantity}</td>
                                    <td className="py-3 text-end fw-bold">${item.amount.toFixed(2)}</td>
                                </tr>
                            ))}
                            {/* Empty rows for aesthetics */}
                            {[1, 2, 3].map(i => (
                                <tr key={'empty-' + i} style={{ height: '40px' }}>
                                    <td></td><td></td><td></td><td></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Totals & Signature */}
                <div className="row mt-5">
                    <div className="col-7">
                        <div className="border border-dark p-3 bg-light" style={{ minHeight: '120px' }}>
                            <span className="small fw-bold border-bottom border-dark pb-1 pe-3">SPECIAL NOTES</span>
                            <p className="small mt-2 mb-0 italic">{invoice.notes || "Official business document. Please retain for your records."}</p>
                        </div>
                    </div>
                    <div className="col-5">
                        <div className="d-flex justify-content-between mb-2">
                            <span className="fw-bold">SUBTOTAL:</span>
                            <span>${totals.subtotal.toFixed(2)}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-3 border-top border-dark pt-2">
                            <span className="h5 fw-bold">TOTAL USD:</span>
                            <span className="h5 fw-bold">${invoice.amount.toFixed(2)}</span>
                        </div>

                        <div className="text-center pt-5 mt-4">
                            <div className="border-top border-dark mx-auto w-75 pt-1">
                                <span className="small fw-bold">AUTHORIZED SEAL</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .classic-retro-template {
                    font-family: 'Times New Roman', Times, serif;
                }
                .italic { font-style: italic; }
            `}</style>
        </div>
    );
};

export default ClassicRetroTemplate;
