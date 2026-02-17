import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, Download, Send, Printer, Edit, FileText, Palette, Clock, CheckCircle2, X, MessageCircle, Mail } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import TemplateRegistry from '../components/TemplateRegistry';
import PaymentReceiptModal from '../components/PaymentReceiptModal';
import { fetchInvoiceById, fetchCompanyById, updateInvoice, sendDocumentEmail } from '../services/api';
import { hasPermission } from '../utils/permissions';

const QuotationView = () => {
    const [searchParams] = useSearchParams();
    const [quote, setQuote] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSendingEmail, setIsSendingEmail] = useState(false);
    const [showReceiptModal, setShowReceiptModal] = useState(false);

    useEffect(() => {
        const loadQuote = async () => {
            try {
                const quoteId = searchParams.get('id');
                if (!quoteId) { setIsLoading(false); return; }
                const { data: found } = await fetchInvoiceById(quoteId);
                if (found) {
                    let companyData = found.company;
                    if (!companyData && found.companyId) {
                        try { const { data: comp } = await fetchCompanyById(found.companyId); companyData = comp; } catch (err) { }
                    }
                    const toNum = (v) => parseFloat(v) || 0;
                    const formatted = {
                        ...found,
                        id: found.number || found.id,
                        dbId: found.id,
                        quotationNumber: found.number,
                        items: (found.items || []).map(i => ({ ...i, rate: toNum(i.rate), quantity: toNum(i.quantity), tax: toNum(i.tax), amount: toNum(i.amount) })),
                        customer: { ...(found.Customer || {}), ...(found.customerSnapshot || {}) },
                        company: companyData || { companyName: 'My Company' },
                        amount: toNum(found.totalAmount),
                        createdOn: found.invoiceDate ? new Date(found.invoiceDate).toLocaleDateString('en-GB') : 'N/A'
                    };
                    setQuote(formatted);
                }
            } catch (err) { console.error(err); }
            finally { setIsLoading(false); }
        };
        loadQuote();
    }, [searchParams]);

    const handleTemplateChange = async (e) => {
        const newId = parseInt(e.target.value);
        const updatedQuote = { ...quote, templateId: newId };
        setQuote(updatedQuote);

        try {
            await updateInvoice(quote.dbId || quote.id, { templateId: newId });
            console.log(`Template updated to ID ${newId} on backend.`);
        } catch (err) {
            console.error("Error updating template on backend:", err);
            alert("Failed to save template selection to database.");
        }
    };

    const handlePrint = () => { window.print(); };

    const handleShareWhatsApp = async () => {
        if (!quote) return;

        // Smart Share (Best for Mobile)
        if (navigator.share && navigator.canShare) {
            try {
                const doc = new jsPDF();
                doc.setFontSize(20);
                doc.text("QUOTATION", 105, 20, { align: "center" });
                doc.setFontSize(12);
                doc.text(`Quotation #: ${quote.quotationNumber}`, 20, 40);
                doc.text(`Customer: ${quote.customer.name}`, 20, 50);
                const tableData = quote.items.map(item => [item.product, item.quantity, item.rate.toLocaleString(), item.amount.toLocaleString()]);
                autoTable(doc, { startY: 60, head: [['Product', 'Qty', 'Rate', 'Amount']], body: tableData });
                const pdfBlob = doc.output('blob');
                const file = new File([pdfBlob], `Quotation_${quote.quotationNumber}.pdf`, { type: 'application/pdf' });

                if (navigator.canShare({ files: [file] })) {
                    await navigator.share({
                        files: [file],
                        title: `Quotation ${quote.quotationNumber}`,
                        text: `Assalam-o-Alaikum, here is your quotation ${quote.id}.`
                    });
                    return;
                }
            } catch (err) { console.log("Share failed:", err); }
        }

        // Fallback for Desktop
        const customerPhone = quote.customer?.whatsapp || quote.customer?.phone || quote.customer?.mobile || '';
        if (!customerPhone) {
            alert('Customer phone number not found!');
            return;
        }
        const message = `Assalam-o-Alaikum, here is your quotation ${quote.id} for the amount of Rs ${quote.amount.toLocaleString()}.\n\n(Note: Download PDF and send as attachment).`;
        const encodedMessage = encodeURIComponent(message);
        let phone = customerPhone.replace(/[^0-9]/g, '');
        if (phone.startsWith('0')) phone = '92' + phone.substring(1);
        window.open(`https://wa.me/${phone}?text=${encodedMessage}`, '_blank');
    };

    const handleDownloadPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(20);
        doc.text("QUOTATION", 105, 20, { align: "center" });
        doc.setFontSize(12);
        doc.text(`Quotation #: ${quote.quotationNumber}`, 20, 40);
        doc.text(`Date: ${quote.createdOn}`, 20, 50);
        doc.text(`Customer: ${quote.customer.name}`, 20, 60);

        const tableData = quote.items.map(item => [
            item.product,
            item.quantity,
            item.rate.toLocaleString(),
            item.amount.toLocaleString()
        ]);

        autoTable(doc, {
            startY: 70,
            head: [['Product', 'Qty', 'Rate', 'Amount']],
            body: tableData,
        });

        const finalY = doc.lastAutoTable.finalY + 10;
        doc.text(`Total Amount: Rs ${quote.amount.toLocaleString()}`, 140, finalY);

        doc.save(`Quotation_${quote.quotationNumber}.pdf`);
    };

    const handleSendEmail = async () => {
        if (!quote) return;
        const customerEmail = quote.customer?.email;
        if (!customerEmail) {
            alert('Customer email not found!');
            return;
        }

        setIsSendingEmail(true);
        try {
            await sendDocumentEmail(quote.dbId, {
                recipientEmail: customerEmail,
                recipientName: quote.customer.name
            });
            alert(`Quotation sent successfully to ${customerEmail}`);
        } catch (error) {
            console.error('Error sending email:', error);
            alert('Failed to send email. Please check server logs.');
        } finally {
            setIsSendingEmail(false);
        }
    };

    if (isLoading) return <div className="text-center p-5">Loading...</div>;
    if (!quote) return <div className="text-center p-5">Not Found</div>;

    const totals = {
        subtotal: quote.amount,
        finalTotal: quote.amount,
        tax: 0
    };

    return (
        <div className="min-vh-100 bg-light p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="d-flex align-items-center gap-3">
                    <button className="btn btn-outline-secondary" onClick={() => window.location.href = '/quotations/list'}><ArrowLeft size={18} /></button>
                    <div>
                        <h1 className="h3 fw-bold mb-0">Quotation Details</h1>
                        <p className="text-muted mb-0 small">Quotation: <span className="fw-semibold">{quote.id}</span></p>
                    </div>
                </div>
                <div className="d-flex gap-2">
                    <button className="btn btn-outline-secondary" onClick={handlePrint}><Printer size={16} className="me-2" />Print</button>
                    <button className="btn btn-primary" onClick={() => window.location.href = `/quotations/create?id=${quote.dbId}`}><Edit size={16} className="me-2" />Edit</button>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-body p-0">
                            {TemplateRegistry.render(quote.templateId || 20, { invoice: quote, totals })}
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-body">
                            <h6 className="fw-bold mb-3 d-flex align-items-center gap-2">
                                <Palette size={18} className="text-secondary" />
                                Switch Template
                            </h6>
                            <select
                                className="form-select shadow-sm border-dark border-opacity-25"
                                value={quote.templateId || 20}
                                onChange={handleTemplateChange}
                            >
                                {TemplateRegistry.getTemplates('quotation').map(tmpl => (
                                    <option key={tmpl.id} value={tmpl.id}>{tmpl.name}</option>
                                ))}
                            </select>
                            <p className="small text-muted mt-2 mb-0 italic">* Changes design instantly</p>
                        </div>
                    </div>

                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-body">
                            <h6 className="fw-bold mb-3">Share & Action</h6>
                            <div className="d-grid gap-2">
                                <button
                                    className="btn btn-success d-flex align-items-center justify-content-center gap-2"
                                    onClick={handleShareWhatsApp}
                                >
                                    <MessageCircle size={18} />
                                    Share on WhatsApp
                                </button>
                                <button
                                    className="btn btn-outline-primary d-flex align-items-center justify-content-center gap-2"
                                    onClick={handleSendEmail}
                                    disabled={isSendingEmail}
                                >
                                    {isSendingEmail ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Mail size={18} />
                                            Send via Email
                                        </>
                                    )}
                                </button>
                                <button className="btn btn-outline-secondary d-flex align-items-center justify-content-center gap-2" onClick={handlePrint}>
                                    <Printer size={18} />
                                    Print Quote
                                </button>
                                <button className="btn btn-outline-secondary d-flex align-items-center justify-content-center gap-2" onClick={handleDownloadPDF}>
                                    <Download size={18} />
                                    Download PDF
                                </button>
                                <button
                                    className="btn btn-outline-info d-flex align-items-center justify-content-center gap-2 border-dark"
                                    onClick={() => setShowReceiptModal(true)}
                                >
                                    <FileText size={18} /> View Payment Receipt
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-body">
                            <h6 className="fw-bold mb-3">Quotation Status</h6>
                            <span className={`badge bg-${quote.status === 'accepted' ? 'success' : quote.status === 'sent' ? 'primary' : 'secondary'} mb-3`}>
                                {quote.status?.toUpperCase()}
                            </span>
                            <div className="small">
                                <p className="mb-2 d-flex justify-content-between"><strong>Quotation #:</strong> <span>{quote.quotationNumber}</span></p>
                                <p className="mb-2 d-flex justify-content-between"><strong>Date:</strong> <span>{quote.createdOn}</span></p>
                                <p className="mb-0 d-flex justify-content-between"><strong>Customer:</strong> <span>{quote.customer.name}</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <PaymentReceiptModal
                show={showReceiptModal}
                invoice={quote}
                onClose={() => setShowReceiptModal(false)}
            />

            <style>{`
                @media print {
                    .min-vh-100 { background: white !important; padding: 0 !important; }
                    .col-lg-4, .btn, .d-flex.justify-content-between.align-items-center.mb-4 { display: none !important; }
                    .col-lg-8 { width: 100% !important; }
                    .card { border: none !important; box-shadow: none !important; }
                }
            `}</style>
        </div>
    );
};

export default QuotationView;
