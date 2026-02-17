import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, Download, Send, Printer, Edit, FileText, Palette, Truck, MessageCircle, Mail } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import TemplateRegistry from '../components/TemplateRegistry';
import { fetchInvoiceById, fetchCompanyById, updateInvoice, sendDocumentEmail } from '../services/api';
import { hasPermission } from '../utils/permissions';

const DeliveryChallanView = () => {
    const [searchParams] = useSearchParams();
    const [challan, setChallan] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSendingEmail, setIsSendingEmail] = useState(false);

    useEffect(() => {
        const loadChallan = async () => {
            try {
                const id = searchParams.get('id');
                if (!id) { setIsLoading(false); return; }
                const { data: found } = await fetchInvoiceById(id);
                if (found) {
                    let companyData = found.company;
                    if (!companyData && found.companyId) {
                        try { const { data: comp } = await fetchCompanyById(found.companyId); companyData = comp; } catch (err) { }
                    }
                    const toNum = (v) => parseFloat(v) || 0;
                    const formatted = {
                        ...found,
                        dbId: found.id,
                        challanNumber: found.number,
                        items: (found.items || []).map(i => ({ ...i, rate: toNum(i.rate), quantity: toNum(i.quantity), amount: toNum(i.amount) })),
                        customer: { ...(found.Customer || {}), ...(found.customerSnapshot || {}) },
                        company: companyData || { companyName: 'My Company' },
                        amount: toNum(found.totalAmount),
                        createdOn: found.invoiceDate ? new Date(found.invoiceDate).toLocaleDateString('en-GB') : 'N/A'
                    };
                    setChallan(formatted);
                }
            } catch (err) { console.error(err); }
            finally { setIsLoading(false); }
        };
        loadChallan();
    }, [searchParams]);

    const handleTemplateChange = async (e) => {
        const newId = parseInt(e.target.value);
        const updated = { ...challan, templateId: newId };
        setChallan(updated);

        try {
            await updateInvoice(challan.dbId, { templateId: newId });
        } catch (err) {
            console.error("Error updating template:", err);
            alert("Failed to save template selection.");
        }
    };

    const handlePrint = () => { window.print(); };

    const handleDownloadPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(22);
        doc.setTextColor(0, 102, 204);
        doc.text("DELIVERY CHALLAN", 105, 25, { align: "center" });

        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(`Challan #: ${challan.challanNumber}`, 20, 45);
        doc.text(`Date: ${challan.createdOn}`, 20, 52);

        doc.setFontSize(12);
        doc.setTextColor(0);
        doc.text("DELIVER TO:", 20, 65);
        doc.setFontSize(10);
        doc.text(challan.customer.name, 20, 72);
        doc.text(challan.customer.email || '', 20, 78);

        const tableData = challan.items.map(item => [
            item.product,
            item.quantity,
            item.unit || 'pcs'
        ]);

        autoTable(doc, {
            startY: 90,
            head: [['Product Description', 'Quantity', 'Unit']],
            body: tableData,
            headStyles: { fillColor: [26, 26, 46] }
        });

        const finalY = doc.lastAutoTable.finalY + 20;
        doc.setFontSize(10);
        doc.text("Receiver's Signature: ___________________", 20, finalY);
        doc.text("Authorized Signature: ___________________", 130, finalY);

        doc.save(`Challan_${challan.challanNumber}.pdf`);
    };

    const handleSendEmail = async () => {
        if (!challan) return;
        const customerEmail = challan.customer?.email;
        if (!customerEmail) {
            alert('Customer email not found!');
            return;
        }

        setIsSendingEmail(true);
        try {
            await sendDocumentEmail(challan.dbId, {
                recipientEmail: customerEmail,
                recipientName: challan.customer.name
            });
            alert(`Delivery Challan sent successfully to ${customerEmail}`);
        } catch (error) {
            console.error('Error sending email:', error);
            alert('Failed to send email.');
        } finally {
            setIsSendingEmail(false);
        }
    };

    if (isLoading) return <div className="text-center p-5">Loading...</div>;
    if (!challan) return <div className="text-center p-5">Challan Not Found</div>;

    const totals = { subtotal: challan.amount, finalTotal: challan.amount, tax: 0 };

    return (
        <div className="min-vh-100 bg-light p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="d-flex align-items-center gap-3">
                    <button className="btn btn-white shadow-sm rounded-circle p-2" onClick={() => window.location.href = '/delivery-challans/list'}><ArrowLeft size={18} /></button>
                    <div>
                        <h1 className="h3 fw-bold mb-0">Delivery Challan</h1>
                        <p className="text-muted mb-0 small text-uppercase ls-wide">{challan.challanNumber}</p>
                    </div>
                </div>
                <div className="d-flex gap-2">
                    <button className="btn btn-white shadow-sm px-4" onClick={handlePrint}><Printer size={16} className="me-2" />Print</button>
                    <button className="btn btn-primary shadow-sm px-4" onClick={() => window.location.href = `/delivery-challans/create?id=${challan.dbId}`}><Edit size={16} className="me-2" />Edit</button>
                </div>
            </div>

            <div className="row g-4">
                <div className="col-lg-8">
                    <div className="card shadow-sm border-0 mb-4 overflow-hidden" style={{ borderRadius: '1rem' }}>
                        <div className="card-body p-0">
                            {TemplateRegistry.render(challan.templateId || 30, { invoice: challan, totals })}
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="card shadow-sm border-0 mb-4" style={{ borderRadius: '1rem' }}>
                        <div className="card-body p-4">
                            <h6 className="fw-bold mb-3 d-flex align-items-center gap-2">
                                <Palette size={18} className="text-primary" /> Switch Template
                            </h6>
                            <select
                                className="form-select border-light mb-2 shadow-sm"
                                value={challan.templateId || 30}
                                onChange={handleTemplateChange}
                            >
                                {TemplateRegistry.getTemplates('delivery_challan').map(tmpl => (
                                    <option key={tmpl.id} value={tmpl.id}>{tmpl.name}</option>
                                ))}
                            </select>
                            <p className="small text-muted mb-0 italic">* Changes appear live</p>
                        </div>
                    </div>

                    <div className="card shadow-sm border-0 mb-4" style={{ borderRadius: '1rem' }}>
                        <div className="card-body p-4">
                            <h6 className="fw-bold mb-4 d-flex align-items-center gap-2">
                                <Truck size={18} className="text-primary" /> Delivery Actions
                            </h6>
                            <div className="d-grid gap-3">
                                <button className="btn btn-primary py-2 fw-bold" onClick={handleDownloadPDF}>
                                    <Download size={18} className="me-2" /> Download Challan PDF
                                </button>
                                <button className="btn btn-outline-primary py-2 fw-bold" onClick={handleSendEmail} disabled={isSendingEmail}>
                                    <Mail size={18} className="me-2" /> {isSendingEmail ? 'Sending...' : 'Send to Customer'}
                                </button>
                                <button className="btn btn-outline-secondary py-2 fw-bold" onClick={handlePrint}>
                                    <Printer size={18} className="me-2" /> Print Preview
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="card shadow-sm border-0 mb-4" style={{ borderRadius: '1rem' }}>
                        <div className="card-body p-4">
                            <h6 className="fw-bold mb-3 small text-muted text-uppercase">Logistics Summary</h6>
                            <div className="mb-3">
                                <label className="small text-muted d-block">CHALLAN STATUS</label>
                                <span className={`badge bg-${challan.status === 'delivered' ? 'success' : 'primary'} px-3 py-2 mt-1 rounded-pill`}>
                                    {challan.status?.toUpperCase()}
                                </span>
                            </div>
                            <div className="mb-3 border-top pt-3">
                                <label className="small text-muted d-block">CUSTOMER</label>
                                <div className="fw-bold mt-1">{challan.customer.name}</div>
                                <div className="text-muted small">{challan.customer.email}</div>
                            </div>
                            <div className="mb-0 border-top pt-3">
                                <label className="small text-muted d-block">EXPECTED DELIVERY</label>
                                <div className="fw-bold mt-1">{challan.dueDate ? new Date(challan.dueDate).toLocaleDateString('en-GB') : 'Not Set'}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @media print {
                    .min-vh-100 { background: white !important; padding: 0 !important; }
                    .col-lg-4, .btn, .d-flex.justify-content-between.align-items-center.mb-4 { display: none !important; }
                    .col-lg-8 { width: 100% !important; margin: 0 !important; }
                    .card { border: none !important; box-shadow: none !important; }
                }
            `}</style>
        </div>
    );
};

export default DeliveryChallanView;
