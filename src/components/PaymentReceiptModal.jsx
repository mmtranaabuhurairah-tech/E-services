import React, { useRef, useState } from 'react';
import { X, Printer, Download, CheckCircle2, Mail, Send, DollarSign } from 'lucide-react';
import { sendDocumentEmail, recordPayment } from '../services/api';
import RecordPaymentModal from './RecordPaymentModal';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const PaymentReceiptModal = ({ show, onClose, invoice, onPaymentSuccess }) => {
    const receiptRef = useRef();
    const [isSending, setIsSending] = useState(false);
    const [showPayModal, setShowPayModal] = useState(false);

    if (!show || !invoice) return null;

    const balanceDue = (invoice.amount || 0) - (invoice.paid || 0);
    const payments = invoice.payments || [];
    const company = invoice.company || { companyName: 'My Company', email: '' };
    const customer = invoice.customer || { name: 'Customer', email: '' };

    const handleDownloadPDF = () => {
        const doc = new jsPDF();

        // Header
        doc.setFillColor(0, 0, 0);
        doc.rect(0, 0, 210, 40, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.text("PAYMENT RECEIPT", 105, 25, { align: "center" });

        // Body
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(12);

        // Company & Customer Info
        doc.setFont(undefined, 'bold');
        doc.text("From:", 20, 55);
        doc.setFont(undefined, 'normal');
        doc.text(company.companyName, 20, 62);

        doc.setFont(undefined, 'bold');
        doc.text("To:", 120, 55);
        doc.setFont(undefined, 'normal');
        doc.text(customer.name, 120, 62);

        // Invoice Info
        doc.line(20, 75, 190, 75);
        doc.text(`Invoice Number: ${invoice.id}`, 20, 85);
        doc.text(`Invoice Date: ${invoice.createdOn}`, 20, 92);
        doc.text(`Total Invoice Amount: Rs ${invoice.amount.toLocaleString()}`, 20, 99);

        // Payments Table
        const tableData = payments.map((p, idx) => [
            idx + 1,
            p.paymentDate ? p.paymentDate.split('T')[0] : 'N/A',
            p.paymentMethod || 'Cash',
            p.reference || '-',
            `Rs ${parseFloat(p.amount).toLocaleString()}`
        ]);

        autoTable(doc, {
            startY: 110,
            head: [['#', 'Date', 'Method', 'Reference', 'Amount Paid']],
            body: tableData,
            headStyles: { fillColor: [0, 0, 0] },
            theme: 'striped'
        });

        const finalY = doc.lastAutoTable.finalY + 15;

        // Summary
        doc.setFont(undefined, 'bold');
        doc.text("Summary:", 120, finalY);
        doc.setFont(undefined, 'normal');
        doc.text(`Total Paid:`, 120, finalY + 10);
        doc.text(`Rs ${invoice.paid.toLocaleString()}`, 190, finalY + 10, { align: 'right' });

        doc.setFont(undefined, 'bold');
        doc.text(`Balance Remaining:`, 120, finalY + 20);
        doc.text(`Rs ${balanceDue.toLocaleString()}`, 190, finalY + 20, { align: 'right' });

        if (balanceDue === 0) {
            doc.setTextColor(0, 128, 0);
            doc.text("STATUS: FULLY PAID", 105, finalY + 40, { align: 'center' });
        }

        doc.save(`Receipt_${invoice.id}.pdf`);
    };

    const handleSendEmail = async () => {
        if (!invoice) return;
        const recipientEmail = customer.email;
        if (!recipientEmail) {
            alert("Customer email not found! Please update customer details first.");
            return;
        }

        setIsSending(true);
        try {
            await sendDocumentEmail(invoice.dbId || invoice.id, {
                recipientEmail: recipientEmail,
                recipientName: customer.name,
                isReceipt: true // Signal the backend to generate a receipt PDF
            });
            alert(`Receipt sent successfully to ${recipientEmail}`);
        } catch (err) {
            console.error("Error sending receipt:", err);
            alert("Failed to send email. please check connection.");
        } finally {
            setIsSending(false);
        }
    };

    const handleSavePayment = async (paymentData) => {
        try {
            await recordPayment({
                invoiceId: invoice.dbId || invoice.id,
                ...paymentData
            });
            setShowPayModal(false);
            if (onPaymentSuccess) onPaymentSuccess();
            onClose(); // Close the receipt modal too to refresh everything
            alert("Payment recorded successfully!");
        } catch (err) {
            console.error("Error saving payment from receipt:", err);
            alert("Failed to record payment.");
        }
    };

    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                    <div className="modal-header bg-dark text-white border-0 py-3">
                        <h5 className="modal-title fw-bold">Payment Receipt</h5>
                        <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
                    </div>
                    <div className="modal-body p-4 bg-light" ref={receiptRef}>
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                            <div className="card-body p-5 bg-white">
                                {/* Receipt Header */}
                                <div className="text-center mb-5">
                                    <div className="badge bg-success mb-2 px-3 py-2 rounded-pill">
                                        Official Receipt
                                    </div>
                                    <h2 className="fw-bold text-dark mt-2 mb-1">Mighty Media Tech</h2>
                                    <p className="text-muted small mb-0">Payment Confirmation Document</p>
                                </div>

                                <div className="row mb-5">
                                    <div className="col-6">
                                        <p className="text-muted small mb-1">RECEIVED FROM</p>
                                        <h5 className="fw-bold mb-0">{customer.name}</h5>
                                        <p className="text-muted small mb-0">{customer.email}</p>
                                    </div>
                                    <div className="col-6 text-end">
                                        <p className="text-muted small mb-1">ISSUED BY</p>
                                        <h5 className="fw-bold mb-0">{company.companyName}</h5>
                                        <p className="text-muted small mb-0">{company.email}</p>
                                    </div>
                                </div>

                                <div className="bg-light rounded-4 p-4 mb-5 border border-dashed">
                                    <div className="row text-center">
                                        <div className="col-4 border-end">
                                            <p className="text-muted small mb-1">INVOICE TOTAL</p>
                                            <h5 className="fw-bold mb-0 text-dark">₨ {invoice.amount.toLocaleString()}</h5>
                                        </div>
                                        <div className="col-4 border-end">
                                            <p className="text-muted small mb-1">TOTAL PAID</p>
                                            <h5 className="fw-bold mb-0 text-success">₨ {invoice.paid.toLocaleString()}</h5>
                                        </div>
                                        <div className="col-4">
                                            <p className="text-muted small mb-1">BALANCE DUE</p>
                                            <h5 className="fw-bold mb-0 text-danger">₨ {balanceDue.toLocaleString()}</h5>
                                        </div>
                                    </div>
                                </div>

                                <h6 className="fw-bold text-dark mb-3">Installment History</h6>
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle border-top">
                                        <thead>
                                            <tr className="text-muted small">
                                                <th>DATE</th>
                                                <th>METHOD</th>
                                                <th>REFERENCE</th>
                                                <th className="text-end">AMOUNT</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {payments.length > 0 ? (
                                                payments.map((p, idx) => (
                                                    <tr key={idx}>
                                                        <td className="small">{p.paymentDate ? p.paymentDate.split('T')[0] : 'N/A'}</td>
                                                        <td><span className="badge bg-light text-dark border">{p.paymentMethod}</span></td>
                                                        <td className="text-muted small">{p.reference || '-'}</td>
                                                        <td className="text-end fw-bold text-success">₨ {parseFloat(p.amount).toLocaleString()}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="4" className="text-center py-4 text-muted small italic">No payments recorded yet.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                {balanceDue === 0 && (
                                    <div className="mt-5 text-center">
                                        <div className="d-inline-flex align-items-center gap-2 text-success fw-bold bg-success bg-opacity-10 px-4 py-2 rounded-pill">
                                            <CheckCircle2 size={18} />
                                            FULLY PAID & SETTLED
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer bg-white border-top-0 py-3">
                        <button className="btn btn-outline-secondary px-4 rounded-pill" onClick={onClose} disabled={isSending}>Close</button>

                        {balanceDue > 0 && (
                            <button className="btn btn-success px-4 rounded-pill d-flex align-items-center gap-2" onClick={() => setShowPayModal(true)} disabled={isSending}>
                                <DollarSign size={18} /> Record Payment
                            </button>
                        )}

                        <button className="btn btn-outline-primary px-4 rounded-pill d-flex align-items-center gap-2" onClick={handleSendEmail} disabled={isSending}>
                            {isSending ? (
                                <>
                                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                    Sending...
                                </>
                            ) : (
                                <>
                                    <Mail size={18} /> Send via Email
                                </>
                            )}
                        </button>
                        <button className="btn btn-dark px-4 rounded-pill d-flex align-items-center gap-2" onClick={handleDownloadPDF} disabled={isSending}>
                            <Download size={18} /> Download PDF Receipt
                        </button>
                    </div>
                </div>
            </div>

            {showPayModal && (
                <RecordPaymentModal
                    show={showPayModal}
                    invoice={invoice}
                    onClose={() => setShowPayModal(false)}
                    onSave={handleSavePayment}
                />
            )}
        </div>
    );
};

export default PaymentReceiptModal;
