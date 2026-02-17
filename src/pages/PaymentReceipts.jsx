import React, { useState, useEffect } from 'react';
import { Search, FileText, Download, Eye, DollarSign, TrendingUp, CheckCircle, Clock } from 'lucide-react';
import { fetchInvoices } from '../services/api';
import PaymentReceiptModal from '../components/PaymentReceiptModal';

const PaymentReceipts = () => {
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedInvoice, setSelectedInvoice] = useState(null);
    const [showReceiptModal, setShowReceiptModal] = useState(false);

    useEffect(() => {
        loadInvoices();
    }, []);

    const loadInvoices = async () => {
        try {
            const { data } = await fetchInvoices();
            // Filter only those that have at least some payment or are paid
            const paidOrPartialInvoices = data.filter(inv =>
                (parseFloat(inv.amountPaid) > 0) || inv.status === 'paid'
            ).map(inv => ({
                ...inv,
                id: inv.number || inv.id,
                dbId: inv.id,
                amount: parseFloat(inv.totalAmount) || 0,
                paid: parseFloat(inv.amountPaid) || 0,
                customer: inv.customerSnapshot || { name: 'Unknown' },
                createdOn: inv.invoiceDate ? new Date(inv.invoiceDate).toLocaleDateString('en-GB') : 'N/A'
            }));
            setInvoices(paidOrPartialInvoices);
        } catch (err) {
            console.error("Error loading invoices for receipts:", err);
        } finally {
            setLoading(false);
        }
    };

    const filteredInvoices = invoices.filter(inv =>
        inv.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inv.customer.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleViewReceipt = (invoice) => {
        setSelectedInvoice(invoice);
        setShowReceiptModal(true);
    };

    const stats = {
        totalCollected: invoices.reduce((sum, inv) => sum + inv.paid, 0),
        pendingBalance: invoices.reduce((sum, inv) => sum + (inv.amount - inv.paid), 0),
        fullyPaidCount: invoices.filter(inv => inv.status === 'paid').length
    };

    return (
        <div className="container-fluid p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="h3 fw-bold mb-1">Payment Receipts</h1>
                    <p className="text-muted small mb-0">Manage and view receipts for all invoice payments</p>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="row g-3 mb-4">
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm bg-primary bg-opacity-10 text-primary">
                        <div className="card-body d-flex align-items-center p-4">
                            <div className="rounded-circle bg-primary bg-opacity-25 p-3 me-3">
                                <DollarSign size={24} />
                            </div>
                            <div>
                                <p className="small mb-1 opacity-75 fw-medium">Total Collected</p>
                                <h3 className="fw-bold mb-0 text-dark">₨ {stats.totalCollected.toLocaleString()}</h3>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm bg-success bg-opacity-10 text-success">
                        <div className="card-body d-flex align-items-center p-4">
                            <div className="rounded-circle bg-success bg-opacity-25 p-3 me-3">
                                <CheckCircle size={24} />
                            </div>
                            <div>
                                <p className="small mb-1 opacity-75 fw-medium">Fully Paid</p>
                                <h3 className="fw-bold mb-0 text-dark">{stats.fullyPaidCount} <small className="text-muted fw-normal fs-6">Invoices</small></h3>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm bg-warning bg-opacity-10 text-warning">
                        <div className="card-body d-flex align-items-center p-4">
                            <div className="rounded-circle bg-warning bg-opacity-25 p-3 me-3">
                                <Clock size={24} />
                            </div>
                            <div>
                                <p className="small mb-1 opacity-75 fw-medium">Pending Balance</p>
                                <h3 className="fw-bold mb-0 text-dark">₨ {stats.pendingBalance.toLocaleString()}</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                <div className="card-header bg-white py-3 border-bottom-0">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <div className="input-group search-bar border rounded-pill overflow-hidden bg-light px-2" style={{ maxWidth: '400px' }}>
                                <span className="input-group-text bg-transparent border-0"><Search size={18} className="text-muted" /></span>
                                <input
                                    type="text"
                                    className="form-control bg-transparent border-0 shadow-none py-2"
                                    placeholder="Search by Invoice # or Customer..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light text-muted small text-uppercase">
                                <tr>
                                    <th className="ps-4 py-3">Invoice #</th>
                                    <th>Customer</th>
                                    <th>Total Amount</th>
                                    <th>Amount Paid</th>
                                    <th>Balance</th>
                                    <th>Status</th>
                                    <th className="text-end pe-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="7" className="text-center py-5">
                                            <div className="spinner-border text-primary spinner-border-sm me-2" role="status"></div>
                                            Loading receipts...
                                        </td>
                                    </tr>
                                ) : filteredInvoices.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="text-center py-5">
                                            <div className="mb-3"><FileText size={48} className="text-muted opacity-25" /></div>
                                            <h6 className="text-muted">No receipts found matching your criteria.</h6>
                                        </td>
                                    </tr>
                                ) : (
                                    filteredInvoices.map((inv) => {
                                        const balance = inv.amount - inv.paid;
                                        return (
                                            <tr key={inv.dbId}>
                                                <td className="ps-4 fw-bold">{inv.id}</td>
                                                <td>
                                                    <div className="fw-medium">{inv.customer.name}</div>
                                                    <div className="small text-muted">{inv.customer.email || 'No Email'}</div>
                                                </td>
                                                <td className="fw-semibold">₨ {inv.amount.toLocaleString()}</td>
                                                <td className="text-success fw-bold">₨ {inv.paid.toLocaleString()}</td>
                                                <td className={balance > 0 ? "text-danger fw-medium" : "text-muted"}>
                                                    ₨ {balance.toLocaleString()}
                                                </td>
                                                <td>
                                                    {balance === 0 ? (
                                                        <span className="badge bg-success-subtle text-success border border-success border-opacity-25 rounded-pill px-3">Fully Paid</span>
                                                    ) : (
                                                        <span className="badge bg-warning-subtle text-warning border border-warning border-opacity-25 rounded-pill px-3">Installment</span>
                                                    )}
                                                </td>
                                                <td className="text-end pe-4">
                                                    <button
                                                        className="btn btn-sm btn-dark rounded-pill px-3 d-flex align-items-center gap-2 ms-auto"
                                                        onClick={() => handleViewReceipt(inv)}
                                                    >
                                                        <Eye size={14} /> View Receipt
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <PaymentReceiptModal
                show={showReceiptModal}
                invoice={selectedInvoice}
                onClose={() => setShowReceiptModal(false)}
                onPaymentSuccess={loadInvoices}
            />

            <style>{`
                .search-bar:focus-within {
                    border-color: var(--primary-color) !important;
                    background-color: #fff !important;
                    box-shadow: 0 0 0 0.25rem var(--primary-glow) !important;
                }
                .badge { font-weight: 600; padding: 0.5em 0.75em; }
                .bg-success-subtle { background-color: #d1e7dd !important; }
                .bg-warning-subtle { background-color: #fff3cd !important; }
            `}</style>
        </div>
    );
};

export default PaymentReceipts;
