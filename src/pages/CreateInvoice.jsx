import React, { useState, useEffect, useCallback, useMemo } from "react";
import { ArrowLeft, Palette, Settings, Edit2 } from 'lucide-react';
import TemplateRegistry from '../components/TemplateRegistry';
import { createInvoice, updateInvoice, fetchInvoiceById, fetchInvoices, fetchCompanies, fetchCustomers, fetchNextNumber } from '../services/api';
import { hasPermission } from '../utils/permissions';

const InvoiceManagement = () => {
  // Check if we're in edit mode
  const urlParams = new URLSearchParams(window.location.search);
  const editInvoiceId = urlParams.get('id');
  const isEditMode = !!editInvoiceId;

  // Form state
  const [number, setNumber] = useState('');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState('');
  const [showDueDate, setShowDueDate] = useState(false);
  const [status, setStatus] = useState('draft');
  const [databaseId, setDatabaseId] = useState(null);
  const [billedBy, setBilledBy] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerWhatsapp, setCustomerWhatsapp] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [signatureName, setSignatureName] = useState('');
  const [signatureUrl, setSignatureUrl] = useState(''); // New state for signature image
  const [notes, setNotes] = useState('');
  const [terms, setTerms] = useState('');
  const [bankAccount, setBankAccount] = useState('');
  const [templateId, setTemplateId] = useState(3);
  const [customerId, setCustomerId] = useState(null); // Added state for customer ID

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
  const [recurring, setRecurring] = useState(false);
  const [recurringFrequency, setRecurringFrequency] = useState('monthly');
  const [recurringInterval, setRecurringInterval] = useState('1');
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
  const BILLERS = [];
  const SIGNATURES = [];

  useEffect(() => {
    if (isEditMode) {
      loadInvoiceForEdit(editInvoiceId);
    } else {
      generateNewInvoiceNumber();
    }

    // Load dropdown data
    loadCompanies();
    loadCustomers();

    // Default Settings logic
    const savedSettings = localStorage.getItem('app_settings');
    if (savedSettings && !isEditMode) {
      try {
        const parsed = JSON.parse(savedSettings);
        if (parsed.currency) setCurrency(parsed.currency);
        if (parsed.defaultTax !== undefined) setEnableTax(parsed.defaultTax);
        if (parsed.defaultRoundOff !== undefined) setRoundOff(parsed.defaultRoundOff);
      } catch (e) { console.error(e) }
    }

    // Load selected template from gallery if exists
    const storedTemplate = localStorage.getItem('selectedTemplateForInvoice');
    if (storedTemplate && !isEditMode) {
      try {
        const tmpl = JSON.parse(storedTemplate);
        if (tmpl.id) setTemplateId(tmpl.id);
      } catch (e) {
        console.error("Error parsing stored template:", e);
      }
    }
  }, [isEditMode, editInvoiceId]);

  const loadInvoiceForEdit = async (id) => {
    try {
      const { data } = await fetchInvoiceById(id);
      const invoiceToEdit = data;

      // ... mapping logic as before ...
      if (invoiceToEdit) {
        const convertDateToInput = (dateStr) => {
          if (!dateStr) return '';
          try {
            // Handle both ISO string from DB and custom format
            if (dateStr.includes('T')) return dateStr.split('T')[0];

            // ... existing logic ...
            const parts = dateStr.split(' ');
            if (parts.length === 3) {
              // ... existing map ...
            }
            return new Date(dateStr).toISOString().split('T')[0];
          } catch (e) {
            console.error('Date conversion error:', e);
          }
          return '';
        };

        setDatabaseId(invoiceToEdit.id);
        setNumber(invoiceToEdit.number || invoiceToEdit.id);
        setReferenceNumber(invoiceToEdit.referenceNumber || '');
        setInvoiceDate(convertDateToInput(invoiceToEdit.invoiceDate) || '2025-03-25');

        if (invoiceToEdit.dueDate) {
          setDueDate(convertDateToInput(invoiceToEdit.dueDate));
          setShowDueDate(true);
        }

        setStatus(invoiceToEdit.status || 'draft');
        setBilledBy(invoiceToEdit.billedBy || '');
        setCustomerName(invoiceToEdit.customerSnapshot?.name || '');
        setCustomerEmail(invoiceToEdit.customerSnapshot?.email || '');
        setCustomerPhone(invoiceToEdit.customerSnapshot?.phone || '');
        setCustomerWhatsapp(invoiceToEdit.customerSnapshot?.whatsapp || '');
        setCurrency(invoiceToEdit.currency || 'USD');
        setSignatureName(invoiceToEdit.signatureName || 'Adrian');
        setNotes(invoiceToEdit.notes || '');
        setTerms(invoiceToEdit.terms || '');
        setBankAccount(invoiceToEdit.bankAccount || '');

        // Load items
        if (invoiceToEdit.items && invoiceToEdit.items.length > 0) {
          setItems(invoiceToEdit.items.map(item => ({
            ...item,
            id: item._id || item.id || Date.now() + Math.random()
          })));
        }

        // Load additional charges
        if (invoiceToEdit.additionalCharges && invoiceToEdit.additionalCharges.length > 0) {
          setAdditionalCharges(invoiceToEdit.additionalCharges);
        }

        setGlobalDiscount(invoiceToEdit.globalDiscount || 0);
        setRecurring(invoiceToEdit.recurring || false);
        setRecurringFrequency(invoiceToEdit.recurringFrequency || 'monthly');
        setRecurringInterval(invoiceToEdit.recurringInterval || '1');
        setTemplateId(invoiceToEdit.templateId || 3);
        setCustomerId(invoiceToEdit.customerId || null);

        // Find and set company if companyId exists
        if (invoiceToEdit.companyId && companies.length > 0) {
          const comp = companies.find(c => c.id === invoiceToEdit.companyId);
          if (comp) {
            setSelectedCompany(comp);
            setCompanyLogo(comp.logo || 'https://mightymediatech.com/assets/mmt-favicon-01-e1717150448802.png');
          }
        }
      }
    } catch (err) {
      console.error("Error loading invoice:", err);
      // Fallback
    }
  };

  const generateNewInvoiceNumber = async () => {
    try {
      const { data } = await fetchNextNumber('invoice');
      setNumber(data.number);
    } catch (e) {
      console.error("Error fetching next invoice number:", e);
      // Fallback with prefix
      const savedSettings = localStorage.getItem('app_settings');
      const prefix = savedSettings ? JSON.parse(savedSettings).invoicePrefix || 'INV-' : 'INV-';
      setNumber(`${prefix}${String(Date.now()).slice(-3)}`);
    }
  };

  const loadCompanies = async () => {
    try {
      const { data } = await fetchCompanies();
      setCompanies(data);

      // Auto-select based on Navbar Switcher
      const activeId = localStorage.getItem('activeCompanyId');
      if (activeId && !isEditMode) {
        handleCompanySelect(activeId, data);
      }
    } catch (e) { console.error(e) }
  };

  const loadCustomers = async () => {
    try {
      const { data } = await fetchCustomers();
      setCustomers(data);
    } catch (e) { console.error(e) }
  };

  // Memoized totals calculation
  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
    const additionalTotal = additionalCharges.reduce((sum, charge) =>
      sum + (parseFloat(charge.amount) || 0), 0
    );
    const beforeDiscount = subtotal + additionalTotal;
    const discountAmount = (beforeDiscount * globalDiscount) / 100;
    const afterDiscount = beforeDiscount - discountAmount;
    const finalTotal = roundOff ? Math.round(afterDiscount) : afterDiscount;
    const roundOffAmount = finalTotal - afterDiscount;

    return {
      subtotal,
      additionalTotal,
      discountAmount,
      roundOffAmount,
      finalTotal
    };
  }, [items, additionalCharges, globalDiscount, roundOff]);

  // Number to words (optimized)
  const numberToWords = useCallback((num) => {
    if (num === 0) return 'Zero Dollars';

    const belowTwenty = [
      '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
      'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
      'Seventeen', 'Eighteen', 'Nineteen'
    ];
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

  // Validation (customerEmail بھی چیک کرو)
  const validateForm = useCallback(() => {
    const newErrors = {};

    if (!customerName.trim()) newErrors.customerName = 'Customer name is required';
    if (!customerEmail.trim()) newErrors.customerEmail = 'Customer email is required'; // ← نیا validation
    if (!billedBy.trim()) newErrors.billedBy = 'Billed by is required';
    if (!status) newErrors.status = 'Status is required';
    if (items.length === 1 && items[0].product === 'Enter Product Name' && items[0].quantity === 0) {
      newErrors.items = 'Add at least one valid item';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [customerName, customerEmail, billedBy, status, items]);




  // Removed localStorage fallback to prevent overwriting API data

  const handleCompanySelect = (companyId, companyList = null) => {
    // Convert to number for comparison since established IDs are numbers
    const id = Number(companyId);
    const listToSearch = companyList || companies;
    const company = listToSearch.find(c => c.id === id);
    setSelectedCompany(company);

    if (company) {
      // Set Logo
      if (company.logo) setCompanyLogo(company.logo);

      // Set Billed By (Company Name)
      setBilledBy(company.companyName);

      // Setup Bank Accounts
      if (company.banks && company.banks.length > 0) {
        setAvailableBankAccounts(company.banks);
        // Default to first one formatted as string for the Invoice View to display
        const acc = company.banks[0];
        setBankAccount(`${acc.bankName} - ${acc.accountNumber}`);
      } else {
        setAvailableBankAccounts([]);
        setBankAccount('');
      }

      // Setup Signatures
      if (company.signatures && company.signatures.some(s => s.url)) {
        const validSigs = company.signatures.filter(s => s.url);
        setAvailableSignatures(validSigs);
        if (validSigs.length > 0) {
          setSignatureName(validSigs[0].label || 'Authorized Signature');
          setSignatureUrl(validSigs[0].url); // Set default URL
        }
      } else {
        setAvailableSignatures([]);
        setSignatureName('');
        setSignatureUrl('');
      }
    } else {
      // Reset if cleared
      setCompanyLogo('https://ui-avatars.com/api/?name=Company&background=000&color=fff');
      setAvailableBankAccounts([]);
      setAvailableSignatures([]);
      setSignatureUrl('');
      setBilledBy('');
    }
  };

  // Handle submit (save to backend)
  const handleSubmit = useCallback(async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const invoiceData = {
        number,
        customerSnapshot: { // Corrected from 'customer' to 'customerSnapshot'
          name: customerName,
          email: customerEmail,
          phone: customerPhone,
          whatsapp: customerWhatsapp,
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(customerName)}`
        },
        invoiceDate: new Date(invoiceDate).toISOString().split('T')[0], // Corrected from 'createdOn'
        totalAmount: totals.finalTotal, // Corrected from 'amount'
        amountPaid: status === 'paid' ? totals.finalTotal : 0, // Corrected from 'paid'
        status: status.toLowerCase().replace(' ', '-'),
        paymentMode: 'Cash',
        dueDate: showDueDate && dueDate ? new Date(dueDate).toISOString().split('T')[0] : null,
        referenceNumber,
        billedBy,
        companyId: selectedCompany ? selectedCompany.id : null,
        customerId: customerId,
        currency,
        items: items.filter(item => item.product !== 'Enter Product Name' && item.quantity > 0),
        additionalCharges: additionalCharges.filter(c => c.amount > 0),
        globalDiscount,
        notes,
        terms,
        bankAccount,
        signatureName,
        signatureUrl,
        recurringFrequency,
        recurringInterval,
        templateId,
      };

      if (isEditMode) {
        await updateInvoice(databaseId || editInvoiceId, invoiceData);
        alert(`Invoice ${number} updated successfully!`);
      } else {
        await createInvoice(invoiceData);
        alert(`Invoice ${number} created successfully!`);
      }

      // Redirect back to list
      setTimeout(() => {
        window.location.href = '/invoices/list';
      }, 500);

    } catch (error) {
      console.error('Error saving invoice:', error);
      const serverMsg = error.response?.data?.message || error.response?.data?.error || '';
      const validationErrors = error.response?.data?.errors ? JSON.stringify(error.response.data.errors) : '';
      alert(`Error saving invoice: ${serverMsg || error.message} ${validationErrors}`);
    } finally {
      setIsSubmitting(false);
    }
  }, [number, customerName, customerEmail, billedBy, status, invoiceDate, dueDate, showDueDate,
    referenceNumber, currency, items, additionalCharges, globalDiscount, notes, terms,
    bankAccount, signatureName, signatureUrl, recurring, recurringFrequency, recurringInterval,
    totals.finalTotal, validateForm, isEditMode, editInvoiceId]);

  // Items management
  const addNewRow = useCallback(() => {
    const newItem = {
      id: Date.now(),
      product: "Enter Product Name",
      quantity: 0,
      unit: "Unit",
      rate: 0,
      discount: 0,
      tax: enableTax ? 0 : 0,
      amount: 0
    };
    setItems(prev => [...prev, newItem]);
  }, [enableTax]);

  const removeRow = useCallback((id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const updateItem = useCallback((id, field, value) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };

        const quantity = parseFloat(field === 'quantity' ? value : updated.quantity) || 0;
        const rate = parseFloat(field === 'rate' ? value : updated.rate) || 0;
        const discount = parseFloat(field === 'discount' ? value : updated.discount) || 0;
        const tax = parseFloat(field === 'tax' ? value : updated.tax) || 0;

        let baseAmount = quantity * rate;
        const discountAmount = (baseAmount * discount) / 100;
        baseAmount -= discountAmount;
        const taxAmount = enableTax ? (baseAmount * tax) / 100 : 0;
        updated.amount = baseAmount + taxAmount;

        return updated;
      }
      return item;
    }));
  }, [enableTax]);

  // Auto-fill product
  const handleProductSelect = useCallback((productName) => {
    const product = PRODUCTS.find(p => p.name === productName);
    if (product && items.length > 0) {
      updateItem(items[0].id, 'product', product.name);
      updateItem(items[0].id, 'rate', product.rate);
      updateItem(items[0].id, 'tax', product.tax);
      updateItem(items[0].id, 'unit', product.unit);
      setSelectedProduct('');
    }
  }, [items, updateItem]);

  // Additional charges
  const addAdditionalCharge = useCallback(() => {
    setAdditionalCharges(prev => [...prev, {
      id: Date.now(),
      name: 'Additional Charge',
      amount: 0
    }]);
  }, []);

  const updateAdditionalCharge = useCallback((id, field, value) => {
    setAdditionalCharges(prev => prev.map(charge =>
      charge.id === id ? { ...charge, [field]: value } : charge
    ));
  }, []);

  const removeAdditionalCharge = useCallback((id) => {
    setAdditionalCharges(prev => prev.filter(charge => charge.id !== id));
  }, []);

  // Error display component
  const ErrorMessage = ({ field }) => errors[field] ? (
    <div className="text-danger small mt-1">{errors[field]}</div>
  ) : null;

  return (
    <div className="p-4 bg-light min-vh-100">
      <div className="d-flex align-items-center gap-3 mb-4">
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={() => window.location.href = '/invoices'}
        >
          <ArrowLeft size={16} />
        </button>
        <h1 className="display-6 fw-bold mb-0">
          {isEditMode ? `Edit Invoice - ${number}` : 'Create New Invoice'}
        </h1>
      </div>

      <div>
        {/* Header Section */}
        <div className="border-bottom mb-4 pb-3 bg-white p-3 rounded shadow-sm">
          <div className="row justify-content-between">
            <div className="col-xl-5 col-lg-7">
              <div className="row gx-3">

                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Invoice Number</label>
                    <input
                      type="text"
                      className="form-control bg-light"
                      value={number}
                      readOnly
                      style={{ cursor: 'not-allowed' }}
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Reference Number</label>
                    <input
                      type="text"
                      className={`form-control ${errors.referenceNumber ? 'form-error' : ''}`}
                      value={referenceNumber}
                      onChange={(e) => setReferenceNumber(e.target.value)}
                    />
                    <ErrorMessage field="referenceNumber" />
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={invoiceDate}
                      onChange={(e) => setInvoiceDate(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-md-12">
                  <div className="mb-3">
                    {!showDueDate ? (
                      <button
                        className="btn btn-link text-primary p-0 text-decoration-none"
                        onClick={() => setShowDueDate(true)}
                      >
                        + Add Due Date
                      </button>
                    ) : (
                      <div className="d-flex align-items-center gap-2">
                        <div className="flex-fill">
                          <label className="form-label fw-semibold">Due Date</label>
                          <input
                            type="date"
                            className="form-control"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                          />
                        </div>
                        <button
                          className="btn btn-sm btn-outline-danger mt-4"
                          onClick={() => {
                            setShowDueDate(false);
                            setDueDate('');
                          }}
                        >
                          ✕
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <div className="col-md-12">
                  <div className="d-flex align-items-center flex-wrap gap-2 mb-3">
                    <div className="form-check form-switch me-4">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        id="recurring"
                        checked={recurring}
                        onChange={(e) => setRecurring(e.target.checked)}
                      />
                      <label className="form-check-label" htmlFor="recurring">
                        Recurring Invoice
                      </label>
                    </div>
                    {recurring && (
                      <div className="d-flex align-items-center gap-2" style={{ width: '200px' }}>
                        <select
                          className="form-select form-select-sm"
                          value={recurringFrequency}
                          onChange={(e) => setRecurringFrequency(e.target.value)}
                        >
                          <option value="weekly">Weekly</option>
                          <option value="monthly">Monthly</option>
                          <option value="yearly">Yearly</option>
                        </select>
                        <select
                          className="form-select form-select-sm"
                          value={recurringInterval}
                          onChange={(e) => setRecurringInterval(e.target.value)}
                          style={{ width: '80px' }}
                        >
                          <option value="1">1</option>
                          <option value="2">2</option>
                          <option value="3">3</option>
                          <option value="6">6</option>
                          <option value="12">12</option>
                        </select>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-4 col-lg-5">
              <div className="row">
                <div className="col-lg-12 mb-3">
                  <div className="border border-dashed bg-light rounded text-center p-3">
                    <img
                      src={companyLogo}
                      alt="Company Logo"
                      style={{ maxHeight: '80px', width: 'auto' }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://ui-avatars.com/api/?name=Company&background=000&color=fff';
                      }}
                    />
                    <p className="text-muted small mt-2 mb-0">
                      {selectedCompany ? selectedCompany.companyName : 'Your Company Logo'}
                    </p>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="row gx-3">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label fw-semibold">
                          Status <span className="text-danger">*</span>
                        </label>
                        <select
                          className={`form-select ${errors.status ? 'form-error' : ''}`}
                          value={status}
                          onChange={(e) => setStatus(e.target.value)}
                        >
                          <option value="">Select Status</option>
                          <option value="draft">Draft</option>
                          <option value="paid">Paid</option>
                          <option value="unpaid">Unpaid</option>
                          <option value="partially-paid">Partially Paid</option>
                          <option value="overdue">Overdue</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        <ErrorMessage field="status" />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label fw-semibold">Currency</label>
                        <select
                          className="form-select"
                          value={currency}
                          onChange={(e) => setCurrency(e.target.value)}
                        >
                          <option value="USD">USD - Dollar</option>
                          <option value="EUR">EUR - Euro</option>
                          <option value="GBP">GBP - Pound</option>
                          <option value="INR">INR - Rupee</option>
                          <option value="JPY">JPY - Yen</option>
                          <option value="PKR">PKR - Pakistani Rupee</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-12">
                  <div className="d-flex align-items-center justify-content-between border rounded p-2">
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        id="enable_tax"
                        checked={enableTax}
                        onChange={(e) => setEnableTax(e.target.checked)}
                      />
                      <label className="form-check-label" htmlFor="enable_tax">
                        Enable Tax Calculation
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bill From / To */}
        <div className="border-bottom mb-4 pb-3 bg-white p-3 rounded shadow-sm">
          <div className="row">
            <div className="col-lg-6">
              <div className="card shadow-none border rounded">
                <div className="card-body p-3">
                  <h6 className="mb-3 fw-bold">Bill From</h6>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Select Company <span className="text-danger">*</span>
                    </label>
                    <select
                      className={`form-select ${errors.billedBy ? 'form-error' : ''}`}
                      value={selectedCompany ? selectedCompany.id : ''}
                      onChange={(e) => handleCompanySelect(e.target.value)}
                      disabled={!!localStorage.getItem('activeCompanyId')}
                    >
                      <option value="">Select Company</option>
                      {companies.map(company => (
                        <option key={company.id} value={company.id}>{company.companyName}</option>
                      ))}
                    </select>
                    {localStorage.getItem('activeCompanyId') && (
                      <div className="small text-muted mt-1">
                        <i className="bi bi-info-circle me-1"></i>
                        Business context locked by Header Switcher.
                      </div>
                    )}
                    {/* Hidden input to maintain billedBy state for validation if needed, 
                        though handleCompanySelect updates billedBy state variable too. 
                    */}
                    <div className="form-text text-muted small">
                      Selecting a company will auto-fill Logo, Signatures & Bank Details.
                    </div>
                    <ErrorMessage field="billedBy" />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="card shadow-none border rounded">
                <div className="card-body p-3">
                  <h6 className="mb-3 fw-bold">Bill To</h6>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Customer Name <span className="text-danger">*</span>
                    </label>
                    <select
                      className={`form-select ${errors.customerName ? 'form-error' : ''}`}
                      value={customerName}
                      onChange={(e) => {
                        const selectedCust = customers.find(c => c.name === e.target.value);
                        setCustomerName(e.target.value);
                        setCustomerId(selectedCust ? selectedCust.id : null);

                        if (selectedCust?.email) {
                          setCustomerEmail(selectedCust.email);
                        } else {
                          setCustomerEmail('');
                        }

                        if (selectedCust?.phone || selectedCust?.mobile) {
                          setCustomerPhone(selectedCust.phone || selectedCust.mobile);
                        } else {
                          setCustomerPhone('');
                        }

                        if (selectedCust?.whatsapp) {
                          setCustomerWhatsapp(selectedCust.whatsapp);
                        } else {
                          setCustomerWhatsapp('');
                        }
                      }}
                    >
                      <option value="">Select Customer</option>
                      {customers
                        .filter(customer => !selectedCompany || !customer.companyId || customer.companyId === selectedCompany.id)
                        .map((customer) => (
                          <option
                            key={customer.id || customer.name}
                            value={customer.name}
                          >
                            {customer.name}
                            {customer.company ? ` (${customer.company})` : ''}
                          </option>
                        ))}
                    </select>
                    <ErrorMessage field="customerName" />
                  </div>

                  {/* Customer Email Field */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Customer Email <span className="text-danger">*</span>
                    </label>
                    <input
                      type="email"
                      className={`form-control ${errors.customerEmail ? 'form-error' : ''}`}
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="customer@example.com"
                    />
                    <ErrorMessage field="customerEmail" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Items Section */}
        <div className="border-bottom mb-4 pb-3 bg-white p-3 rounded shadow-sm">
          <div className="row mb-4">
            <div className="col-xl-4 col-md-6">
              <h6 className="mb-3 fw-bold">Add Items</h6>
              <div className="mb-3">
                <label className="form-label">Quick Add Product</label>
                <select
                  className="form-select"
                  value={selectedProduct}
                  onChange={(e) => {
                    setSelectedProduct(e.target.value);
                    if (e.target.value) handleProductSelect(e.target.value);
                  }}
                >
                  <option value="">Select Product</option>
                  {PRODUCTS.map(product => (
                    <option key={product.name} value={product.name}>{product.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="table-responsive rounded border">
            <table className="table table-bordered m-0 bg-white">
              <thead className="table-dark">
                <tr>
                  <th style={{ width: '25%' }}>Product/Service</th>
                  <th style={{ width: '8%' }}>Qty</th>
                  <th style={{ width: '8%' }}>Unit</th>
                  <th style={{ width: '10%' }}>Rate</th>
                  <th style={{ width: '10%' }}>Discount %</th>
                  <th style={{ width: '10%' }}>Tax %</th>
                  <th style={{ width: '12%' }}>Amount</th>
                  <th style={{ width: '5%' }}></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={item.product}
                        onChange={(e) => updateItem(item.id, 'product', e.target.value)}
                        placeholder="Product name"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="form-control form-control-sm"
                        value={item.quantity}
                        onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                        min="0"
                        step="0.01"
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={item.unit}
                        onChange={(e) => updateItem(item.id, 'unit', e.target.value)}
                        placeholder="Unit"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="form-control form-control-sm"
                        value={item.rate}
                        onChange={(e) => updateItem(item.id, 'rate', e.target.value)}
                        min="0"
                        step="0.01"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="form-control form-control-sm"
                        value={item.discount}
                        onChange={(e) => updateItem(item.id, 'discount', e.target.value)}
                        min="0"
                        max="100"
                        step="0.1"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="form-control form-control-sm"
                        value={item.tax}
                        onChange={(e) => updateItem(item.id, 'tax', e.target.value)}
                        min="0"
                        step="0.1"
                        disabled={!enableTax}
                        style={{ backgroundColor: enableTax ? 'white' : '#f8f9fa' }}
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        className="form-control form-control-sm bg-light"
                        value={`${item.amount.toFixed(2)}`}
                        readOnly
                      />
                    </td>
                    <td>
                      {items.length > 1 && (
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => removeRow(item.id)}
                          title="Remove item"
                        >
                          <span className="visually-hidden">Remove</span>✕
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {errors.items && (
                  <tr>
                    <td colSpan="8" className="text-danger text-center py-2">
                      <ErrorMessage field="items" />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="mt-3">
            <button
              onClick={addNewRow}
              className="btn btn-outline-primary btn-sm"
            >
              + Add New Row
            </button>
          </div>
        </div>

        {/* Extra Information & Totals */}
        <div className="row">
          <div className="col-lg-7">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white border-0">
                <ul className="nav nav-tabs card-header-tabs">
                  <li className="nav-item">
                    <button
                      className={`nav-link ${activeTab === 'notes' ? 'active' : ''}`}
                      onClick={() => setActiveTab('notes')}
                    >
                      Notes
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className={`nav-link ${activeTab === 'terms' ? 'active' : ''}`}
                      onClick={() => setActiveTab('terms')}
                    >
                      Terms & Conditions
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className={`nav-link ${activeTab === 'bank' ? 'active' : ''}`}
                      onClick={() => setActiveTab('bank')}
                    >
                      Bank Details
                    </button>
                  </li>
                </ul>
              </div>
              <div className="card-body">
                {activeTab === 'notes' && (
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Additional Notes</label>
                    <textarea
                      className="form-control"
                      rows="4"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Enter any additional notes..."
                    />
                  </div>
                )}
                {activeTab === 'terms' && (
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Terms & Conditions</label>
                    <textarea
                      className="form-control"
                      rows="4"
                      value={terms}
                      onChange={(e) => setTerms(e.target.value)}
                      placeholder="Enter terms and conditions..."
                    />
                  </div>
                )}
                {activeTab === 'bank' && (
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Bank Account</label>
                    <select
                      className="form-select"
                      value={bankAccount}
                      onChange={(e) => setBankAccount(e.target.value)}
                    >
                      <option value="">Select Bank Account</option>
                      {/* Show Company Bank Accounts if available */}
                      {availableBankAccounts.length > 0 ? (
                        availableBankAccounts.map((acc, idx) => (
                          <option key={idx} value={`${acc.bankName} - ${acc.accountNumber}`}>
                            {acc.bankName} ({acc.accountNumber.slice(-4)})
                          </option>
                        ))
                      ) : (
                        /* Fallback to default list if no company selected */
                        BANK_ACCOUNTS.map(account => (
                          <option key={account} value={account}>{account}</option>
                        ))
                      )}
                    </select>
                    {availableBankAccounts.length > 0 && (
                      <div className="form-text text-primary small">
                        Showing accounts from selected company: {selectedCompany?.companyName}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-lg-5">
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
                        // Optional: Sync back to localStorage for this session
                        const selectedTmpl = TemplateRegistry.getTemplates().find(t => t.id === newId);
                        if (selectedTmpl) {
                          localStorage.setItem('selectedTemplateForInvoice', JSON.stringify(selectedTmpl));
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
                        src={TemplateRegistry.getTemplates().find(t => t.id === templateId)?.image || 'https://ui-avatars.com/api/?name=Inv&size=50'}
                        alt="Template"
                        className="w-100 h-100 object-fit-cover"
                        onError={(e) => e.target.src = 'https://ui-avatars.com/api/?name=Inv&size=50'}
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
                      onClick={() => window.location.href = "/invoices/templates"}
                    >
                      View all templates in gallery →
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="fw-semibold">Subtotal</span>
                    <span className="fw-semibold">${totals.subtotal.toFixed(2)}</span>
                  </div>

                  {additionalCharges.map((charge) => (
                    <div key={charge.id} className="d-flex align-items-center justify-content-between mb-2">
                      <input
                        type="text"
                        className="form-control form-control-sm flex-fill me-2"
                        value={charge.name}
                        onChange={(e) => updateAdditionalCharge(charge.id, 'name', e.target.value)}
                        placeholder="Charge name"
                      />
                      <input
                        type="number"
                        className="form-control form-control-sm"
                        style={{ width: '100px' }}
                        value={charge.amount}
                        onChange={(e) => updateAdditionalCharge(charge.id, 'amount', e.target.value)}
                        min="0"
                        step="0.01"
                      />
                      <button
                        className="btn btn-sm btn-outline-danger ms-2"
                        onClick={() => removeAdditionalCharge(charge.id)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}

                  {additionalCharges.length === 0 && (
                    <div className="mb-3">
                      <button
                        className="btn btn-link p-0 text-primary"
                        onClick={addAdditionalCharge}
                      >
                        + Add Additional Charges
                      </button>
                    </div>
                  )}

                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="fw-semibold">Global Discount %</span>
                    <div className="d-flex align-items-center" style={{ width: '120px' }}>
                      <input
                        type="number"
                        className="form-control form-control-sm"
                        value={globalDiscount}
                        onChange={(e) => setGlobalDiscount(Math.max(0, parseFloat(e.target.value) || 0))}
                        min="0"
                        max="100"
                        style={{ width: '80px' }}
                      />
                      <span className="ms-1">%</span>
                    </div>
                  </div>

                  <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        id="roundoff"
                        checked={roundOff}
                        onChange={(e) => setRoundOff(e.target.checked)}
                      />
                      <label className="form-check-label" htmlFor="roundoff">
                        Round Off Total
                      </label>
                    </div>
                    <span className="text-muted small">
                      {roundOff ? `+${totals.roundOffAmount.toFixed(2)}` : '0.00'}
                    </span>
                  </div>

                  <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                    <h5 className="fw-bold mb-0">Total ({currency})</h5>
                    <h5 className="fw-bold mb-0 text-primary">${totals.finalTotal.toFixed(2)}</h5>
                  </div>

                  <div className="mb-4">
                    <small className="text-muted">Total in Words:</small>
                    <p className="fw-semibold mb-2">{numberToWords(Math.floor(totals.finalTotal))}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold mb-2">Authorized Signature</label>
                  <select
                    className="form-select mb-2"
                    value={signatureName}
                    onChange={(e) => {
                      const selectedLabel = e.target.value;
                      setSignatureName(selectedLabel);

                      // Find signature in company list to get URL
                      if (availableSignatures.length > 0) {
                        const selectedSig = availableSignatures.find(s => (s.label || `Signature #${availableSignatures.indexOf(s) + 1}`) === selectedLabel);
                        if (selectedSig) {
                          setSignatureUrl(selectedSig.url);
                        } else {
                          // If user manually switched to a default one or something else (logic fallback)
                          setSignatureUrl('');
                        }
                      }
                    }}
                  >
                    <option value="">Select Signature</option>
                    {availableSignatures.length > 0 ? (
                      availableSignatures.map((sig, idx) => (
                        <option key={idx} value={sig.label || `Signature #${idx + 1}`}>
                          {sig.label || `Signature #${idx + 1}`}
                        </option>
                      ))
                    ) : (
                      SIGNATURES.map(sig => (
                        <option key={sig} value={sig}>{sig}</option>
                      ))
                    )}
                  </select>

                  <div className="mb-2">
                    <p className="text-center text-muted small mb-2">OR</p>
                    <input
                      type="text"
                      className="form-control"
                      value={signatureName}
                      onChange={(e) => setSignatureName(e.target.value)}
                      placeholder="Enter signature name"
                    />
                  </div>

                  <div className="border border-dashed rounded p-3 text-center bg-light">
                    <label className="d-block mb-2 fw-semibold small text-muted">
                      Upload Signature Image
                    </label>
                    <input
                      type="file"
                      className="form-control form-control-sm"
                      accept="image/*"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="d-flex align-items-center justify-content-between pt-3">
          <button
            className="btn btn-outline-secondary"
            onClick={() => window.location.href = '/invoices'}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          {(isEditMode ? hasPermission('invoices', 'update') : hasPermission('invoices', 'create')) && (
            <button
              className="btn btn-primary"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  {isEditMode ? 'Updating...' : 'Saving...'}
                </>
              ) : (
                isEditMode ? 'Update Invoice' : 'Save Invoice'
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default InvoiceManagement;