import React, { useState, useEffect, useCallback, useMemo } from "react";
import { ArrowLeft, Truck, Settings, Edit2, Palette, FileText } from 'lucide-react';
import TemplateRegistry from '../components/TemplateRegistry';
import { createDeliveryChallan, updateDeliveryChallan, fetchInvoiceById, fetchCompanies, fetchCustomers, fetchNextNumber } from '../services/api';
import { hasPermission } from '../utils/permissions';

const CreateDeliveryChallan = () => {
    // Check if we're in edit mode
    const urlParams = new URLSearchParams(window.location.search);
    const editChallanId = urlParams.get('id');
    const isEditMode = !!editChallanId;

    // Form state
    const [number, setNumber] = useState('');
    const [referenceNumber, setReferenceNumber] = useState('');
    const [challanDate, setChallanDate] = useState(new Date().toISOString().split('T')[0]);
    const [deliveryDate, setDeliveryDate] = useState('');
    const [showDeliveryDate, setShowDeliveryDate] = useState(true);
    const [status, setStatus] = useState('draft');
    const [databaseId, setDatabaseId] = useState(null);
    const [billedBy, setBilledBy] = useState('');
    const [customerName, setCustomerName] = useState('');
    const [customerEmail, setCustomerEmail] = useState('');
    const [currency, setCurrency] = useState('PKR');
    const [notes, setNotes] = useState('');
    const [terms, setTerms] = useState('');
    const [templateId, setTemplateId] = useState(30);
    const [customerId, setCustomerId] = useState(null);

    // Items
    const [items, setItems] = useState([
        {
            id: 1,
            product: "Enter Product Name",
            quantity: 0,
            unit: "Unit",
            rate: 0,
            amount: 0
        }
    ]);

    // Selection Data
    const [customers, setCustomers] = useState([]);
    const [companies, setCompanies] = useState([]);
    const [selectedCompany, setSelectedCompany] = useState(null);
    const [companyLogo, setCompanyLogo] = useState('https://mightymediatech.com/assets/mmt-favicon-01-e1717150448802.png');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (isEditMode) {
            loadChallanForEdit(editChallanId);
        } else {
            generateNewChallanNumber();
            // Load selected template from gallery if exists
            const storedTemplate = localStorage.getItem('selectedTemplateForChallan');
            if (storedTemplate) {
                try {
                    const tmpl = JSON.parse(storedTemplate);
                    if (tmpl.id) setTemplateId(tmpl.id);
                } catch (e) { console.error(e) }
            }
        }

        loadCompanies();
        loadCustomers();
    }, [isEditMode, editChallanId]);

    const loadChallanForEdit = async (id) => {
        try {
            const { data } = await fetchInvoiceById(id);
            if (data) {
                setDatabaseId(data.id);
                setNumber(data.number);
                setReferenceNumber(data.referenceNumber || '');
                setChallanDate(data.invoiceDate ? data.invoiceDate.split('T')[0] : '');
                if (data.dueDate) {
                    setDeliveryDate(data.dueDate.split('T')[0]);
                }
                setStatus(data.status || 'draft');
                setBilledBy(data.billedBy || '');
                setCustomerName(data.customerSnapshot?.name || '');
                setCustomerEmail(data.customerSnapshot?.email || '');
                setCurrency(data.currency || 'PKR');
                setNotes(data.notes || '');
                setTerms(data.terms || '');
                if (data.items) setItems(data.items);
                setTemplateId(data.templateId || 30);
                setCustomerId(data.customerId);

                // Set company
                const { data: companyData } = await fetchCompanies();
                const comp = companyData.find(c => c.id === data.companyId);
                if (comp) {
                    setSelectedCompany(comp);
                    setCompanyLogo(comp.logo || companyLogo);
                }
            }
        } catch (err) { console.error(err); }
    };

    const generateNewChallanNumber = async () => {
        try {
            const { data } = await fetchNextNumber('delivery_challan');
            setNumber(data.number);
        } catch (e) {
            setNumber(`DC-${String(Date.now()).slice(-3)}`);
        }
    };

    const loadCompanies = async () => {
        try {
            const { data } = await fetchCompanies();
            setCompanies(data);
            const activeId = localStorage.getItem('activeCompanyId');
            if (activeId && !isEditMode) handleCompanySelect(activeId, data);
        } catch (e) { console.error(e) }
    };

    const loadCustomers = async () => {
        try {
            const { data } = await fetchCustomers();
            setCustomers(data);
        } catch (e) { console.error(e) }
    };

    const totals = useMemo(() => {
        const finalTotal = items.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
        return { finalTotal };
    }, [items]);

    const handleCompanySelect = (companyId, companyList = null) => {
        const id = Number(companyId);
        const list = companyList || companies;
        const company = list.find(c => c.id === id);
        setSelectedCompany(company);
        if (company) {
            setCompanyLogo(company.logo || 'https://mightymediatech.com/assets/mmt-favicon-01-e1717150448802.png');
            setBilledBy(company.companyName);
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!customerName.trim()) newErrors.customerName = 'Required';
        if (!billedBy.trim()) newErrors.billedBy = 'Required';
        if (items.length === 1 && items[0].product === 'Enter Product Name' && items[0].quantity === 0) newErrors.items = 'Add items';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;
        setIsSubmitting(true);
        try {
            const challanData = {
                number,
                referenceNumber,
                invoiceDate: challanDate,
                dueDate: deliveryDate || null,
                status,
                customerSnapshot: { name: customerName, email: customerEmail },
                customerId,
                companyId: selectedCompany?.id,
                currency,
                items: items.filter(item => item.product !== 'Enter Product Name' && item.quantity > 0),
                notes,
                terms,
                totalAmount: totals.finalTotal,
                templateId,
                type: 'delivery_challan'
            };
            if (isEditMode) {
                await updateDeliveryChallan(databaseId || editChallanId, challanData);
            } else {
                await createDeliveryChallan(challanData);
            }
            window.location.href = '/delivery-challans/list';
        } catch (error) {
            alert('Error: ' + (error.response?.data?.message || error.message));
        } finally { setIsSubmitting(false); }
    };

    const addNewRow = () => setItems(prev => [...prev, { id: Date.now(), product: "Enter Product Name", quantity: 0, unit: "Unit", rate: 0, amount: 0 }]);
    const updateItem = (id, field, value) => {
        setItems(prev => prev.map(item => {
            if (item.id === id) {
                const updated = { ...item, [field]: value };
                const q = parseFloat(field === 'quantity' ? value : updated.quantity) || 0;
                const r = parseFloat(field === 'rate' ? value : updated.rate) || 0;
                updated.amount = q * r;
                return updated;
            }
            return item;
        }));
    };

    const removeRow = (id) => {
        if (items.length > 1) setItems(items.filter(i => i.id !== id));
    };

    return (
        <div className="p-4 bg-light min-vh-100">
            <div className="d-flex align-items-center justify-content-between mb-4">
                <div className="d-flex align-items-center gap-3">
                    <button className="btn btn-white shadow-sm rounded-circle p-2" onClick={() => window.location.href = '/delivery-challans/list'}>
                        <ArrowLeft size={18} />
                    </button>
                    <div>
                        <h1 className="h3 fw-bold mb-0 text-dark">{isEditMode ? `Edit Challan - ${number}` : 'New Delivery Challan'}</h1>
                        <p className="text-muted small mb-0">Fill out the details to generate a challan</p>
                    </div>
                </div>
                <div className="d-flex gap-2">
                    <button className="btn btn-white shadow-sm px-4" onClick={() => window.location.href = '/delivery-challans/list'}>Cancel</button>
                    <button className="btn btn-primary shadow-sm px-4" onClick={handleSubmit} disabled={isSubmitting}>
                        {isSubmitting ? 'Saving...' : (isEditMode ? 'Update Challan' : 'Save Challan')}
                    </button>
                </div>
            </div>

            <div className="row g-4">
                <div className="col-lg-8">
                    {/* Main Info Card */}
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '1rem' }}>
                        <div className="card-body p-4">
                            <div className="row g-3 mb-4">
                                <div className="col-md-4">
                                    <label className="form-label small fw-bold text-muted">CHALLAN NUMBER</label>
                                    <input type="text" className="form-control bg-light border-0 py-2 fw-bold" value={number} readOnly />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label small fw-bold text-muted">REFERENCE #</label>
                                    <input type="text" className="form-control border-light py-2" value={referenceNumber} onChange={e => setReferenceNumber(e.target.value)} placeholder="e.g. PO-123" />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label small fw-bold text-muted">CHALLAN DATE</label>
                                    <input type="date" className="form-control border-light py-2" value={challanDate} onChange={e => setChallanDate(e.target.value)} />
                                </div>
                            </div>

                            <hr className="opacity-10 my-4" />

                            <div className="row g-4 mb-4">
                                <div className="col-md-6">
                                    <div className="d-flex align-items-center justify-content-between mb-2">
                                        <label className="small fw-bold text-muted">FROM (VENDOR)</label>
                                    </div>
                                    <select className="form-select border-light py-2 mb-2" value={selectedCompany?.id || ''} onChange={e => handleCompanySelect(e.target.value)}>
                                        <option value="">Select Shipping Company</option>
                                        {companies.map(c => <option key={c.id} value={c.id}>{c.companyName}</option>)}
                                    </select>
                                    {selectedCompany && (
                                        <div className="p-3 bg-light rounded-3 small">
                                            <div className="fw-bold">{selectedCompany.companyName}</div>
                                            <div className="text-muted">{selectedCompany.streetAddress}</div>
                                            <div className="text-muted">{selectedCompany.city}, {selectedCompany.state}</div>
                                        </div>
                                    )}
                                </div>
                                <div className="col-md-6">
                                    <div className="d-flex align-items-center justify-content-between mb-2">
                                        <label className="small fw-bold text-muted">DELIVER TO (CUSTOMER)</label>
                                    </div>
                                    <select className="form-select border-light py-2 mb-2" value={customerName} onChange={e => {
                                        const c = customers.find(x => x.name === e.target.value);
                                        setCustomerName(e.target.value);
                                        setCustomerId(c?.id);
                                        setCustomerEmail(c?.email || '');
                                    }}>
                                        <option value="">Select Destination Customer</option>
                                        {customers.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                                    </select>
                                    <input type="email" className="form-control border-light py-2" value={customerEmail} readOnly placeholder="Customer Email" />
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="form-label small fw-bold text-muted">EXPECTED DELIVERY DATE</label>
                                <input type="date" className="form-control border-light py-2" value={deliveryDate} onChange={e => setDeliveryDate(e.target.value)} />
                            </div>
                        </div>
                    </div>

                    {/* Items Card */}
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '1rem' }}>
                        <div className="card-header bg-white border-0 py-3 px-4">
                            <h6 className="mb-0 fw-bold">Items to Deliver</h6>
                        </div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table align-middle mb-0">
                                    <thead className="bg-light">
                                        <tr>
                                            <th className="ps-4 py-3 text-muted small fw-bold">DESCRIPTION</th>
                                            <th className="py-3 text-muted small fw-bold" style={{ width: '120px' }}>QTY</th>
                                            <th className="py-3 text-muted small fw-bold" style={{ width: '120px' }}>UNIT</th>
                                            <th className="py-3 text-muted small fw-bold" style={{ width: '150px' }}>RATE (Opt.)</th>
                                            <th className="py-3 text-muted small fw-bold text-end pe-4">ACTION</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {items.map(item => (
                                            <tr key={item.id}>
                                                <td className="ps-4"><input className="form-control border-light py-2" value={item.product} onChange={e => updateItem(item.id, 'product', e.target.value)} placeholder="e.g. Mechanical Parts - Box A" /></td>
                                                <td><input className="form-control border-light py-2" type="number" value={item.quantity} onChange={e => updateItem(item.id, 'quantity', e.target.value)} /></td>
                                                <td><input className="form-control border-light py-2" value={item.unit} onChange={e => updateItem(item.id, 'unit', e.target.value)} placeholder="pcs" /></td>
                                                <td><input className="form-control border-light py-2" type="number" value={item.rate} onChange={e => updateItem(item.id, 'rate', e.target.value)} /></td>
                                                <td className="text-end pe-4"><button className="btn btn-sm text-danger" onClick={() => removeRow(item.id)}>✕</button></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="p-3 bg-light text-center">
                                <button className="btn btn-outline-primary btn-sm px-4 fw-bold" onClick={addNewRow}>+ Add Another Item</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4">
                    {/* Summary & Settings */}
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '1rem' }}>
                        <div className="card-body p-4">
                            <h6 className="fw-bold mb-3 d-flex align-items-center gap-2">
                                <Settings size={18} className="text-primary" /> Configuration
                            </h6>
                            <div className="mb-3">
                                <label className="form-label small fw-bold text-muted">CURRENCY</label>
                                <select className="form-select bg-light border-0" value={currency} onChange={e => setCurrency(e.target.value)}>
                                    <option value="PKR">PKR (Rs)</option>
                                    <option value="USD">USD ($)</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label small fw-bold text-muted">STATUS</label>
                                <select className="form-select bg-light border-0" value={status} onChange={e => setStatus(e.target.value)}>
                                    <option value="draft">Draft</option>
                                    <option value="shipped">Shipped</option>
                                    <option value="delivered">Delivered</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>

                            <hr className="opacity-10 my-4" />

                            <div className="d-flex justify-content-between align-items-center mb-2">
                                <span className="text-muted small fw-bold uppercase">VALUATION</span>
                                <span className="fw-bold">Rs {totals.finalTotal.toLocaleString()}</span>
                            </div>
                            <p className="text-muted small fst-italic">Note: Prices are optional on delivery challans and can be hidden in templates.</p>
                        </div>
                    </div>

                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '1rem' }}>
                        <div className="card-body p-4">
                            <h6 className="fw-bold mb-3 d-flex align-items-center gap-2">
                                <FileText size={18} className="text-primary" /> Delivery Instructions
                            </h6>
                            <div className="mb-3">
                                <label className="form-label small fw-bold text-muted">NOTES / SPECIAL INSTRUCTIONS</label>
                                <textarea className="form-control border-light" rows="3" value={notes} onChange={e => setNotes(e.target.value)} placeholder="e.g. Contact customer 30 mins before arrival..." />
                            </div>
                            <div className="mb-3">
                                <label className="form-label small fw-bold text-muted">TERMS OF DELIVERY</label>
                                <textarea className="form-control border-light" rows="3" value={terms} onChange={e => setTerms(e.target.value)} placeholder="e.g. Samaan receive karte waqt sign lazmi karein..." />
                            </div>
                        </div>
                    </div>

                    {/* Template Selection Card */}
                    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '1rem' }}>
                        <div className="card-body p-4">
                            <h6 className="fw-bold mb-3 d-flex align-items-center gap-2">
                                <Palette size={18} className="text-primary" /> Select Template
                            </h6>
                            <div className="p-3 bg-light rounded-3 border border-dashed">
                                <div className="mb-3">
                                    <label className="form-label small fw-bold text-muted">CHOOSE DESIGN</label>
                                    <select
                                        className="form-select border-0 shadow-none"
                                        value={templateId}
                                        onChange={(e) => {
                                            const newId = parseInt(e.target.value);
                                            setTemplateId(newId);
                                            const selectedTmpl = TemplateRegistry.getTemplates('delivery_challan').find(t => t.id === newId);
                                            if (selectedTmpl) {
                                                localStorage.setItem('selectedTemplateForChallan', JSON.stringify(selectedTmpl));
                                            }
                                        }}
                                    >
                                        {TemplateRegistry.getTemplates('delivery_challan').map(tmpl => (
                                            <option key={tmpl.id} value={tmpl.id}>{tmpl.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="d-flex align-items-center gap-3">
                                    <div className="bg-white rounded p-1 shadow-sm border" style={{ width: '60px', height: '80px', overflow: 'hidden' }}>
                                        <img
                                            src={TemplateRegistry.getTemplates('delivery_challan').find(t => t.id === templateId)?.image || 'https://ui-avatars.com/api/?name=DC&size=60'}
                                            alt="Template"
                                            className="w-100 h-100 object-fit-cover"
                                            onError={(e) => e.target.src = 'https://ui-avatars.com/api/?name=DC&size=60'}
                                        />
                                    </div>
                                    <div>
                                        <p className="small text-muted mb-0">Currently Selected:</p>
                                        <p className="fw-bold mb-0">
                                            {TemplateRegistry.getTemplates('delivery_challan').find(t => t.id === templateId)?.name}
                                        </p>
                                        <button
                                            className="btn btn-link btn-sm p-0 text-decoration-none mt-1"
                                            type="button"
                                            onClick={() => window.location.href = "/invoices/templates?type=delivery_challan"}
                                        >
                                            View Gallery →
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateDeliveryChallan;
