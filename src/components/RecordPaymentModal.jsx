import React, { useState, useEffect } from 'react';
import { X, DollarSign, Calendar, CreditCard, FileText } from 'lucide-react';

const RecordPaymentModal = ({ invoice, show, onClose, onSave }) => {
    const [amount, setAmount] = useState('');
    const [paymentDate, setPaymentDate] = useState(new Date().toISOString().split('T')[0]);
    const [paymentMethod, setPaymentMethod] = useState('');
    const [reference, setReference] = useState('');
    const [notes, setNotes] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (show && invoice) {
            // Default to full balance due
            const balanceDue = invoice.amount - (invoice.paid || 0);
            setAmount(balanceDue.toFixed(2));
            setPaymentMethod('Cash'); // Default
            setError('');
        }
    }, [show, invoice]);

    if (!show || !invoice) return null;

    const balanceDue = invoice.amount - (invoice.paid || 0);

    const handleSubmit = (e) => {
        e.preventDefault();
        const numAmount = parseFloat(amount);

        if (isNaN(numAmount) || numAmount <= 0) {
            setError('Please enter a valid amount.');
            return;
        }

        if (numAmount > balanceDue + 0.01) { // Allow tiny margin for floating point
            setError(`Amount cannot exceed the balance due ($${balanceDue.toFixed(2)}).`);
            return;
        }

        onSave({
            amount: numAmount,
            date: paymentDate,
            method: paymentMethod,
            reference,
            notes
        });
        onClose();
    };

    return (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content border-0 shadow">
                    <div className="modal-header bg-primary text-white">
                        <h5 className="modal-title fw-bold">Record Payment</h5>
                        <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="modal-body p-4">

                            {/* Summary Card */}
                            <div className="bg-light p-3 rounded mb-4 border">
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-muted">Invoice Amount:</span>
                                    <span className="fw-bold">${invoice.amount.toFixed(2)}</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-muted">Already Paid:</span>
                                    <span className="text-success fw-bold">${(invoice.paid || 0).toFixed(2)}</span>
                                </div>
                                <div className="d-flex justify-content-between border-top pt-2">
                                    <span className="fw-bold">Balance Due:</span>
                                    <span className="fw-bold text-danger">${balanceDue.toFixed(2)}</span>
                                </div>
                            </div>

                            {error && <div className="alert alert-danger small py-2">{error}</div>}

                            <div className="mb-3">
                                <label className="form-label fw-semibold small">Amount Received <span className="text-danger">*</span></label>
                                <div className="input-group">
                                    <span className="input-group-text bg-white text-muted"><DollarSign size={16} /></span>
                                    <input
                                        type="number"
                                        step="0.01"
                                        className="form-control"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="row g-3 mb-3">
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold small">Payment Date <span className="text-danger">*</span></label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-white text-muted"><Calendar size={16} /></span>
                                        <input
                                            type="date"
                                            className="form-control"
                                            value={paymentDate}
                                            onChange={(e) => setPaymentDate(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold small">Payment Method <span className="text-danger">*</span></label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-white text-muted"><CreditCard size={16} /></span>
                                        <select
                                            className="form-select"
                                            value={paymentMethod}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                            required
                                        >
                                            <option value="Cash">Cash</option>
                                            <option value="Bank Transfer">Bank Transfer</option>
                                            <option value="Check">Check</option>
                                            <option value="Credit Card">Credit Card</option>
                                            <option value="Online Payment">Online Payment</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-semibold small">Reference / Transaction ID</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g. Check No, Trx ID"
                                    value={reference}
                                    onChange={(e) => setReference(e.target.value)}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-semibold small">Notes</label>
                                <textarea
                                    className="form-control"
                                    rows="2"
                                    placeholder="Add any internal notes..."
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                ></textarea>
                            </div>

                        </div>
                        <div className="modal-footer bg-light">
                            <button type="button" className="btn btn-outline-secondary" onClick={onClose}>Cancel</button>
                            <button type="submit" className="btn btn-primary px-4">Save Payment</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default RecordPaymentModal;
