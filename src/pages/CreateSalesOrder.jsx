import React, { useState, useEffect, useCallback, useMemo } from "react";
import { ArrowLeft, Palette, Settings, Edit2 } from 'lucide-react';
import TemplateRegistry from '../components/TemplateRegistry';
import { createSalesOrder, updateSalesOrder, fetchInvoiceById, fetchCompanies, fetchCustomers, fetchNextNumber } from '../services/api';
import { hasPermission } from '../utils/permissions';

const CreateSalesOrder = () => {
    // Check if we're in edit mode
    const urlParams = new URLSearchParams(window.location.search);
    const editOrderId = urlParams.get('id');
    const isEditMode = !!editOrderId;

    // Form state
    const [number, setNumber] = useState('');
    const [referenceNumber, setReferenceNumber] = useState('');
    const [orderDate, setOrderDate] = useState(new Date().toISOString().split('T')[0]);
    const [deliveryDate, setDeliveryDate] = useState('');
    const [showDeliveryDate, setShowDeliveryDate] = useState(false);
    const [status, setStatus] = useState('draft');
    const [databaseId, setDatabaseId] = useState(null);
    const [billedBy, setBilledBy] = useState('');
    const [customerName, setCustomerName] = useState('');
    const [customerEmail, setCustomerEmail] = useState('');
    const [currency, setCurrency] = useState('USD');
    const [signatureName, setSignatureName] = useState('');
    const [signatureUrl, setSignatureUrl] = useState('');
    const [notes, setNotes] = useState('');
    const [terms, setTerms] = useState('');
    const [bankAccount, setBankAccount] = useState('');
    const [templateId, setTemplateId] = useState(3);
    const [customerId, setCustomerId] = useState(null);

    // Items & calculations
    const [items, setItems] = useState([
        {
            id: 1,
            product: "Enter Product Name",
            quantity: 0,
            unit: "Unit",
            rate: 0,
            discount: 0,
            tax: 0,
            amount: 0
        }
    ]);

    // Settings
    const [customers, setCustomers] = useState([]);
    const [enableTax, setEnableTax] = useState(true);
    const [roundOff, setRoundOff] = useState(true);
    const [globalDiscount, setGlobalDiscount] = useState(0);
    const [additionalCharges, setAdditionalCharges] = useState([]);
    const [activeTab, setActiveTab] = useState('notes');

    // Company Selection State
    const [companies, setCompanies] = useState([]);
    const [selectedCompany, setSelectedCompany] = useState(null);
    const [companyLogo, setCompanyLogo] = useState('https://mightymediatech.com/assets/mmt-favicon-01-e1717150448802.png');
    const [availableBankAccounts, setAvailableBankAccounts] = useState([]);
    const [availableSignatures, setAvailableSignatures] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    const [selectedProduct, setSelectedProduct] = useState('');

    // Constants
    const PRODUCTS = [];
    const BANK_ACCOUNTS = [];
    const SIGNATURES = [];

    useEffect(() => {
        if (isEditMode) {
            loadOrderForEdit(editOrderId);
        } else {
            generateNewOrderNumber();
            // Load selected template from gallery if exists
            const storedTemplate = localStorage.getItem('selectedTemplateForOrder');
            if (storedTemplate) {
                try {
                    const tmpl = JSON.parse(storedTemplate);
                    if (tmpl.id) setTemplateId(tmpl.id);
                } catch (e) { console.error(e) }
            }
        }

        loadCompanies();
        loadCustomers();

        const savedSettings = localStorage.getItem('app_settings');
        if (savedSettings && !isEditMode) {
            try {
                const parsed = JSON.parse(savedSettings);
                if (parsed.currency) setCurrency(parsed.currency);
                if (parsed.defaultTax !== undefined) setEnableTax(parsed.defaultTax);
                if (parsed.defaultRoundOff !== undefined) setRoundOff(parsed.defaultRoundOff);
            } catch (e) { console.error(e) }
        }
    }, [isEditMode, editOrderId]);

    const loadOrderForEdit = async (id) => {
        try {
            const { data } = await fetchInvoiceById(id);
            if (data) {
                setDatabaseId(data.id);
                setNumber(data.number);
                setReferenceNumber(data.referenceNumber || '');
                setOrderDate(data.invoiceDate ? data.invoiceDate.split('T')[0] : '');
                if (data.dueDate) {
                    setDeliveryDate(data.dueDate.split('T')[0]);
                    setShowDeliveryDate(true);
                }
                setStatus(data.status || 'draft');
                setBilledBy(data.billedBy || '');
                setCustomerName(data.customerSnapshot?.name || '');
                setCustomerEmail(data.customerSnapshot?.email || '');
                setCurrency(data.currency || 'USD');
                setSignatureName(data.signatureName || '');
                setSignatureUrl(data.signatureUrl || '');
                setNotes(data.notes || '');
                setTerms(data.terms || '');
                setBankAccount(data.bankAccount || '');
                if (data.items) setItems(data.items);
                if (data.additionalCharges) setAdditionalCharges(data.additionalCharges);
                setGlobalDiscount(data.globalDiscount || 0);
                setTemplateId(data.templateId || 3);
                setCustomerId(data.customerId);
            }
        } catch (err) { console.error(err); }
    };

    const generateNewOrderNumber = async () => {
        try {
            const { data } = await fetchNextNumber('sales_order');
            setNumber(data.number);
        } catch (e) {
            setNumber(`SO-${String(Date.now()).slice(-3)}`);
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
        const subtotal = items.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
        const additionalTotal = additionalCharges.reduce((sum, charge) => sum + (parseFloat(charge.amount) || 0), 0);
        const beforeDiscount = subtotal + additionalTotal;
        const discountAmount = (beforeDiscount * globalDiscount) / 100;
        const afterDiscount = beforeDiscount - discountAmount;
        const finalTotal = roundOff ? Math.round(afterDiscount) : afterDiscount;
        const roundOffAmount = finalTotal - afterDiscount;
        return { subtotal, additionalTotal, discountAmount, roundOffAmount, finalTotal };
    }, [items, additionalCharges, globalDiscount, roundOff]);

    const numberToWords = useCallback((num) => {
        if (num === 0) return 'Zero Dollars';
        const belowTwenty = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
        const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
        const convertChunk = (n) => {
            if (n < 20) return belowTwenty[n];
            if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? ' ' + belowTwenty[n % 10] : '');
            if (n < 1000) return belowTwenty[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + convertChunk(n % 100) : '');
            return '';
        };
        let result = '';
        const thousand = Math.floor(num / 1000);
        const remainder = num % 1000;
        if (thousand > 0) result += convertChunk(thousand) + ' Thousand ';
        if (remainder > 0) result += convertChunk(remainder);
        return result.trim() + ' Dollars';
    }, []);

    const validateForm = useCallback(() => {
        const newErrors = {};
        if (!customerName.trim()) newErrors.customerName = 'Required';
        if (!billedBy.trim()) newErrors.billedBy = 'Required';
        if (items.length === 1 && items[0].product === 'Enter Product Name' && items[0].quantity === 0) newErrors.items = 'Add items';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }, [customerName, billedBy, items]);

    const handleCompanySelect = (companyId, companyList = null) => {
        const id = Number(companyId);
        const list = companyList || companies;
        const company = list.find(c => c.id === id);
        setSelectedCompany(company);
        if (company) {
            setCompanyLogo(company.logo || 'https://mightymediatech.com/assets/mmt-favicon-01-e1717150448802.png');
            setBilledBy(company.companyName);
            if (company.banks?.length > 0) {
                setAvailableBankAccounts(company.banks);
                setBankAccount(`${company.banks[0].bankName} - ${company.banks[0].accountNumber}`);
            }
            if (company.signatures?.length > 0) {
                setAvailableSignatures(company.signatures);
                setSignatureName(company.signatures[0].label || 'Authorized Signature');
                setSignatureUrl(company.signatures[0].url);
            }
        }
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;
        setIsSubmitting(true);
        try {
            const orderData = {
                number,
                referenceNumber,
                invoiceDate: orderDate,
                dueDate: showDeliveryDate ? deliveryDate : null,
                status,
                customerSnapshot: { name: customerName, email: customerEmail },
                customerId,
                companyId: selectedCompany?.id,
                currency,
                items: items.filter(item => item.product !== 'Enter Product Name' && item.quantity > 0),
                additionalCharges: additionalCharges.filter(c => c.amount > 0),
                globalDiscount,
                notes,
                terms,
                bankAccount,
                signatureName,
                signatureUrl,
                totalAmount: totals.finalTotal,
                templateId,
                type: 'sales_order'
            };
            if (isEditMode) {
                await updateSalesOrder(databaseId || editOrderId, orderData);
            } else {
                await createSalesOrder(orderData);
            }
            window.location.href = '/sales-orders/list';
        } catch (error) {
            alert('Error: ' + (error.response?.data?.message || error.message));
        } finally { setIsSubmitting(false); }
    };

    const addNewRow = () => setItems(prev => [...prev, { id: Date.now(), product: "Enter Product Name", quantity: 0, unit: "Unit", rate: 0, discount: 0, tax: 0, amount: 0 }]);
    const updateItem = (id, field, value) => {
        setItems(prev => prev.map(item => {
            if (item.id === id) {
                const updated = { ...item, [field]: value };
                const q = parseFloat(field === 'quantity' ? value : updated.quantity) || 0;
                const r = parseFloat(field === 'rate' ? value : updated.rate) || 0;
                const d = parseFloat(field === 'discount' ? value : updated.discount) || 0;
                const t = parseFloat(field === 'tax' ? value : updated.tax) || 0;
                let base = q * r;
                base -= (base * d) / 100;
                updated.amount = base + (enableTax ? (base * t) / 100 : 0);
                return updated;
            }
            return item;
        }));
    };

    const ErrorMessage = ({ field }) => errors[field] ? <div className="text-danger small mt-1">{errors[field]}</div> : null;

    return (
        <div className="p-4 bg-light min-vh-100">
            <div className="d-flex align-items-center gap-3 mb-4">
                <button className="btn btn-outline-secondary btn-sm" onClick={() => window.location.href = '/sales-orders/list'}>
                    <ArrowLeft size={16} />
                </button>
                <h1 className="display-6 fw-bold mb-0">{isEditMode ? `Edit Sales Order - ${number}` : 'Create New Sales Order'}</h1>
            </div>

            <div className="border-bottom mb-4 pb-3 bg-white p-3 rounded shadow-sm">
                <div className="row justify-content-between">
                    <div className="col-xl-5 col-lg-7">
                        <div className="row gx-3">
                            <div className="col-md-6 mb-3">
                                <label className="form-label fw-semibold">Order Number</label>
                                <input type="text" className="form-control bg-light" value={number} readOnly />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label fw-semibold">Reference Number</label>
                                <input type="text" className="form-control" value={referenceNumber} onChange={e => setReferenceNumber(e.target.value)} />
                            </div>
                            <div className="col-lg-12 mb-3">
                                <label className="form-label fw-semibold">Date</label>
                                <input type="date" className="form-control" value={orderDate} onChange={e => setOrderDate(e.target.value)} />
                            </div>
                            <div className="col-lg-12 mb-3">
                                {!showDeliveryDate ? (
                                    <button className="btn btn-link text-primary p-0 text-decoration-none" onClick={() => setShowDeliveryDate(true)}>+ Add Delivery Date</button>
                                ) : (
                                    <div className="d-flex align-items-center gap-2">
                                        <div className="flex-fill">
                                            <label className="form-label fw-semibold">Delivery Date</label>
                                            <input type="date" className="form-control" value={deliveryDate} onChange={e => setDeliveryDate(e.target.value)} />
                                        </div>
                                        <button className="btn btn-sm btn-outline-danger mt-4" onClick={() => { setShowDeliveryDate(false); setDeliveryDate(''); }}>✕</button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-4 col-lg-5">
                        <div className="border border-dashed bg-light rounded text-center p-3 mb-3">
                            <img src={companyLogo} alt="Logo" style={{ maxHeight: '80px' }} />
                            <p className="text-muted small mt-2 mb-0">{selectedCompany?.companyName || 'Logo'}</p>
                        </div>
                        <div className="row gx-3">
                            <div className="col-md-6 mb-3">
                                <label className="form-label fw-semibold">Status *</label>
                                <select className="form-select" value={status} onChange={e => setStatus(e.target.value)}>
                                    <option value="draft">Draft</option>
                                    <option value="confirmed">Confirmed</option>
                                    <option value="shipped">Shipped</option>
                                    <option value="delivered">Delivered</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label fw-semibold">Currency</label>
                                <select className="form-select" value={currency} onChange={e => setCurrency(e.target.value)}>
                                    <option value="USD">USD</option>
                                    <option value="PKR">PKR</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="border-bottom mb-4 pb-3 bg-white p-3 rounded shadow-sm">
                <div className="row">
                    <div className="col-lg-6 mb-3">
                        <h6 className="fw-bold">Bill From</h6>
                        <select className="form-select" value={selectedCompany?.id || ''} onChange={e => handleCompanySelect(e.target.value)}>
                            <option value="">Select Company</option>
                            {companies.map(c => <option key={c.id} value={c.id}>{c.companyName}</option>)}
                        </select>
                    </div>
                    <div className="col-lg-6 mb-3">
                        <h6 className="fw-bold">Bill To</h6>
                        <select className="form-select mb-2" value={customerName} onChange={e => {
                            const c = customers.find(x => x.name === e.target.value);
                            setCustomerName(e.target.value);
                            setCustomerId(c?.id);
                            setCustomerEmail(c?.email || '');
                        }}>
                            <option value="">Select Customer</option>
                            {customers.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                        </select>
                        <input type="email" className="form-control" value={customerEmail} readOnly placeholder="Customer Email" />
                    </div>
                </div>
            </div>

            <div className="bg-white p-3 rounded shadow-sm mb-4">
                <table className="table table-bordered">
                    <thead className="table-dark">
                        <tr>
                            <th>Product</th><th>Qty</th><th>Unit</th><th>Rate</th><th>Disc %</th><th>Tax %</th><th>Amount</th><th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map(item => (
                            <tr key={item.id}>
                                <td><input className="form-control form-control-sm" value={item.product} onChange={e => updateItem(item.id, 'product', e.target.value)} /></td>
                                <td><input className="form-control form-control-sm" type="number" value={item.quantity} onChange={e => updateItem(item.id, 'quantity', e.target.value)} /></td>
                                <td><input className="form-control form-control-sm" value={item.unit} onChange={e => updateItem(item.id, 'unit', e.target.value)} /></td>
                                <td><input className="form-control form-control-sm" type="number" value={item.rate} onChange={e => updateItem(item.id, 'rate', e.target.value)} /></td>
                                <td><input className="form-control form-control-sm" type="number" value={item.discount} onChange={e => updateItem(item.id, 'discount', e.target.value)} /></td>
                                <td><input className="form-control form-control-sm" type="number" value={item.tax} onChange={e => updateItem(item.id, 'tax', e.target.value)} disabled={!enableTax} /></td>
                                <td>{item.amount.toFixed(2)}</td>
                                <td><button className="btn btn-sm" onClick={() => removeRow(item.id)}>✕</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <button className="btn btn-outline-primary btn-sm" onClick={addNewRow}>+ Add Row</button>
            </div>

            <div className="row">
                <div className="col-lg-7">
                    <div className="card shadow-sm mb-4">
                        <div className="card-header bg-white">
                            <ul className="nav nav-tabs card-header-tabs">
                                {['notes', 'terms', 'bank'].map(t => <li key={t} className="nav-item"><button className={`nav-link ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>{t.toUpperCase()}</button></li>)}
                            </ul>
                        </div>
                        <div className="card-body">
                            {activeTab === 'notes' && <textarea className="form-control" rows="4" value={notes} onChange={e => setNotes(e.target.value)} />}
                            {activeTab === 'terms' && <textarea className="form-control" rows="4" value={terms} onChange={e => setTerms(e.target.value)} />}
                            {activeTab === 'bank' && <select className="form-select" value={bankAccount} onChange={e => setBankAccount(e.target.value)}>
                                <option value="">Select Bank</option>
                                {availableBankAccounts.map(b => <option key={b.id} value={`${b.bankName} - ${b.accountNumber}`}>{b.bankName}</option>)}
                            </select>}
                        </div>
                    </div>
                </div>
                <div className="col-lg-5">
                    <div className="card shadow-sm p-4">
                        <div className="d-flex justify-content-between mb-2"><span>Subtotal</span><span>${totals.subtotal.toFixed(2)}</span></div>
                        <div className="d-flex justify-content-between mb-2"><span>Global Discount %</span><input type="number" value={globalDiscount} onChange={e => setGlobalDiscount(e.target.value)} style={{ width: '60px' }} /></div>
                        <div className="d-flex justify-content-between border-top pt-2 mt-2"><h5>Total ({currency})</h5><h5 className="text-primary">${totals.finalTotal.toFixed(2)}</h5></div>
                        <p className="small text-muted mt-2">{numberToWords(Math.floor(totals.finalTotal))}</p>
                        {/* Design & Template Section */}
                        <div className="card shadow-sm border-0 mb-4">
                            <div className="card-header bg-white border-0 py-3">
                                <h6 className="mb-0 fw-bold d-flex align-items-center gap-2">
                                    <Palette size={18} className="text-secondary" />
                                    Select Template Design
                                </h6>
                            </div>
                            <div className="card-body pt-0">
                                <div className="p-3 bg-light rounded border border-dashed">
                                    <div className="mb-3">
                                        <label className="form-label small fw-bold text-muted">Choose Theme</label>
                                        <select
                                            className="form-select"
                                            value={templateId}
                                            onChange={(e) => {
                                                const newId = parseInt(e.target.value);
                                                setTemplateId(newId);
                                                const selectedTmpl = TemplateRegistry.getTemplates().find(t => t.id === newId);
                                                if (selectedTmpl) {
                                                    localStorage.setItem('selectedTemplateForOrder', JSON.stringify(selectedTmpl));
                                                }
                                            }}
                                        >
                                            {TemplateRegistry.getTemplates().map(tmpl => (
                                                <option key={tmpl.id} value={tmpl.id}>{tmpl.name}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="d-flex align-items-center gap-3">
                                        <div className="bg-white rounded p-1 shadow-sm border" style={{ width: '50px', height: '60px', overflow: 'hidden' }}>
                                            <img
                                                src={TemplateRegistry.getTemplates().find(t => t.id === templateId)?.image || 'https://ui-avatars.com/api/?name=Order&size=50'}
                                                alt="Template"
                                                className="w-100 h-100 object-fit-cover"
                                                onError={(e) => e.target.src = 'https://ui-avatars.com/api/?name=Order&size=50'}
                                            />
                                        </div>
                                        <div>
                                            <p className="small text-muted mb-0">Previewing:</p>
                                            <p className="fw-bold mb-0">
                                                {TemplateRegistry.getTemplates().find(t => t.id === templateId)?.name || 'Classic Business'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-3">
                                        <button
                                            className="btn btn-link btn-sm p-0 text-decoration-none"
                                            type="button"
                                            onClick={() => window.location.href = "/invoices/templates?type=sales_order"}
                                        >
                                            View all templates in gallery →
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="d-flex justify-content-between mt-4">
                <button className="btn btn-outline-secondary" onClick={() => window.location.href = '/sales-orders/list'}>Cancel</button>
                <button className="btn btn-primary" onClick={handleSubmit} disabled={isSubmitting}>{isSubmitting ? 'Saving...' : (isEditMode ? 'Update Order' : 'Save Order')}</button>
            </div>
        </div>
    );
};

export default CreateSalesOrder;
