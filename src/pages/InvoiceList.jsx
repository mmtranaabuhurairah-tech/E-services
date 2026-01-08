import React, { useState, useEffect } from "react";

function InvoiceList() {
  const [items, setItems] = useState([
    {
      id: 1,
      product: "Nike Jordon",
      quantity: 1,
      unit: "Pcs",
      rate: 1360,
      discount: 0,
      tax: 18,
      amount: 0
    },
    {
      id: 2,
      product: "Enter Product Name",
      quantity: 0,
      unit: "Unit",
      rate: 0,
      discount: 0,
      tax: 0,
      amount: 0
    }
  ]);

  const [recurring, setRecurring] = useState(true);
  const [enableTax, setEnableTax] = useState(true);
  const [roundOff, setRoundOff] = useState(true);
  const [activeTab, setActiveTab] = useState('notes');
  const [globalDiscount, setGlobalDiscount] = useState(0);
  const [currency, setCurrency] = useState('USD');
  const [showDueDate, setShowDueDate] = useState(false);
  const [dueDate, setDueDate] = useState('');
  const [additionalCharges, setAdditionalCharges] = useState([]);

  // Real-time calculation for each item
  useEffect(() => {
    const updatedItems = items.map(item => {
      const quantity = parseFloat(item.quantity) || 0;
      const rate = parseFloat(item.rate) || 0;
      const discount = parseFloat(item.discount) || 0;
      const tax = parseFloat(item.tax) || 0;

      // Calculate base amount
      let baseAmount = quantity * rate;
      
      // Apply discount
      const discountAmount = (baseAmount * discount) / 100;
      baseAmount -= discountAmount;
      
      // Apply tax
      const taxAmount = enableTax ? (baseAmount * tax) / 100 : 0;
      const totalAmount = baseAmount + taxAmount;

      return {
        ...item,
        amount: totalAmount
      };
    });

    setItems(updatedItems);
  }, [enableTax]);

  // Calculate totals
  const calculateTotals = () => {
    const subtotal = items.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
    
    // Calculate tax breakdown (CGST and SGST)
    const totalTaxAmount = items.reduce((sum, item) => {
      const quantity = parseFloat(item.quantity) || 0;
      const rate = parseFloat(item.rate) || 0;
      const discount = parseFloat(item.discount) || 0;
      const tax = parseFloat(item.tax) || 0;
      
      let baseAmount = quantity * rate;
      const discountAmount = (baseAmount * discount) / 100;
      baseAmount -= discountAmount;
      
      return sum + (enableTax ? (baseAmount * tax) / 100 : 0);
    }, 0);

    const cgst = totalTaxAmount / 2;
    const sgst = totalTaxAmount / 2;

    const additionalChargesTotal = additionalCharges.reduce((sum, charge) => 
      sum + (parseFloat(charge.amount) || 0), 0);

    const beforeDiscount = subtotal + additionalChargesTotal;
    const discountAmount = (beforeDiscount * globalDiscount) / 100;
    const afterDiscount = beforeDiscount - discountAmount;
    const finalTotal = roundOff ? Math.round(afterDiscount) : afterDiscount;
    const roundOffAmount = finalTotal - afterDiscount;

    return {
      subtotal,
      cgst,
      sgst,
      additionalChargesTotal,
      discountAmount,
      roundOffAmount,
      finalTotal
    };
  };

  const totals = calculateTotals();

  const numberToWords = (num) => {
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];

    if (num === 0) return 'Zero';
    
    const convertLessThanThousand = (n) => {
      if (n === 0) return '';
      if (n < 10) return ones[n];
      if (n < 20) return teens[n - 10];
      if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 !== 0 ? ' ' + ones[n % 10] : '');
      return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 !== 0 ? ' ' + convertLessThanThousand(n % 100) : '');
    };

    const thousand = Math.floor(num / 1000);
    const remainder = num % 1000;

    let result = '';
    if (thousand > 0) result += convertLessThanThousand(thousand) + ' Thousand';
    if (remainder > 0) result += (result ? ' ' : '') + convertLessThanThousand(remainder);

    return result + ' Dollars';
  };

  const handleSubmit = () => {
    console.log("Form submitted", items, totals, additionalCharges);
    alert("Invoice saved successfully!");
  };

  const addNewRow = () => {
    const newItem = {
      id: items.length + 1,
      product: "Enter Product Name",
      quantity: 0,
      unit: "Unit",
      rate: 0,
      discount: 0,
      tax: 0,
      amount: 0
    };
    setItems([...items, newItem]);
  };

  const removeRow = (id) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const updateItem = (id, field, value) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        
        const quantity = parseFloat(field === 'quantity' ? value : updatedItem.quantity) || 0;
        const rate = parseFloat(field === 'rate' ? value : updatedItem.rate) || 0;
        const discount = parseFloat(field === 'discount' ? value : updatedItem.discount) || 0;
        const tax = parseFloat(field === 'tax' ? value : updatedItem.tax) || 0;

        let baseAmount = quantity * rate;
        const discountAmount = (baseAmount * discount) / 100;
        baseAmount -= discountAmount;
        const taxAmount = enableTax ? (baseAmount * tax) / 100 : 0;
        updatedItem.amount = baseAmount + taxAmount;

        return updatedItem;
      }
      return item;
    }));
  };

  const addAdditionalCharge = () => {
    const newCharge = {
      id: Date.now(),
      name: 'Shipping',
      amount: 0
    };
    setAdditionalCharges([...additionalCharges, newCharge]);
  };

  const removeAdditionalCharge = (id) => {
    setAdditionalCharges(additionalCharges.filter(charge => charge.id !== id));
  };

  const updateAdditionalCharge = (id, field, value) => {
    setAdditionalCharges(additionalCharges.map(charge => 
      charge.id === id ? { ...charge, [field]: value } : charge
    ));
  };

  return (
    <div className="p-4 bg-light min-vh-100">
      <h1 className="display-6 fw-bold mb-4">All Invoices List / Details</h1>

      <div>
        <div className="border-bottom mb-3 pb-3 bg-white p-3 rounded shadow-sm">
          <div className="row justify-content-between">
            <div className="col-xl-5 col-lg-7">
              <div className="row gx-3">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Invoice Number</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="9876543"
                      readOnly
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Reference Number</label>
                    <input
                      type="text"
                      className="form-control"
                      defaultValue="1254569"
                    />
                  </div>
                </div>

                <div className="col-lg-12">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Date</label>
                    <input
                      type="date"
                      className="form-control"
                      defaultValue="2025-03-25"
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
                        id="require_check"
                        checked={recurring}
                        onChange={(e) => setRecurring(e.target.checked)}
                      />
                      <label className="form-check-label" htmlFor="require_check">
                        Recurring
                      </label>
                    </div>

                    {recurring && (
                      <div className="d-flex align-items-center flex-fill gap-2">
                        <select className="form-select flex-fill">
                          <option>Monthly</option>
                          <option>Weekly</option>
                          <option>Yearly</option>
                        </select>
                        <select className="form-select flex-fill">
                          <option>1 Month</option>
                          <option>1 Week</option>
                          <option>1 Year</option>
                        </select>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-4 col-lg-5">
              <div className="row">
                <div className="col-lg-12">
                  <div className="border border-dashed bg-light rounded text-center p-3 mb-3">
                    <img
                      src="https://mightymediatech.com/assets/mmt-favicon-01-e1717150448802.png"
                      className="invoice-logo-dark"
                      alt="Logo"
                      style={{ maxHeight: '80px' }}
                    />
                  </div>
                </div>

                <div className="col-lg-12">
                  <div className="row gx-3">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label fw-semibold">Status</label>
                        <select className="form-select">
                          <option>Select Status</option>
                          <option>Paid</option>
                          <option>Unpaid</option>
                          <option>Cancelled</option>
                          <option>Partially Paid</option>
                          <option>Uncollectable</option>
                        </select>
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
                          <option value="USD">Dollar</option>
                          <option value="EUR">Euro</option>
                          <option value="JPY">Yen</option>
                          <option value="GBP">Pound</option>
                          <option value="INR">Rupee</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="d-flex align-items-center justify-content-between border rounded p-2 mb-3">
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
                        Enable Tax
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-bottom mb-3 pb-3 bg-white p-3 rounded shadow-sm">
          <div className="row">
            <div className="col-lg-6">
              <div className="card shadow-none border">
                <div className="card-body">
                  <h6 className="mb-3 fw-bold">Bill From</h6>
                  <div>
                    <label className="form-label">Billed By</label>
                    <select className="form-select">
                      <option>Select</option>
                      <option>Kanakku</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card shadow-none border">
                <div className="card-body">
                  <h6 className="mb-3 fw-bold">Bill To</h6>
                  <div>
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <label className="form-label mb-0">Customer Name</label>
                   
                    </div>
                    <select className="form-select">
                      <option>Select</option>
                      <option>Timesquare Tech</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-bottom mb-3 pb-3 bg-white p-3 rounded shadow-sm">
          <div className="row">
            <div className="col-xl-4 col-md-6">
              <h6 className="mb-3 fw-bold">Items & Details</h6>

              <div>
                <label className="form-label">Item Type</label>
                <div className="d-flex align-items-center mb-3">
                  <div className="form-check me-3">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="itemType"
                      id="product"
                      defaultChecked
                    />
                    <label className="form-check-label" htmlFor="product">
                      Product
                    </label>
                  </div>

                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="itemType"
                      id="service"
                    />
                    <label className="form-check-label" htmlFor="service">
                      Service
                    </label>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Products/Services</label>
                <select className="form-select">
                  <option>Select</option>
                  <option>Apple iPhone 15</option>
                  <option>Dell XPS 13 9310</option>
                  <option>Bose QuietComfort 45</option>
                  <option>Nike Dri-FIT T-shirt</option>
                  <option>Adidas Ultraboost</option>
                </select>
              </div>
            </div>
          </div>

          <div className="table-responsive rounded border mb-3">
            <table className="table table-bordered m-0 bg-white">
              <thead className="table-dark">
                <tr>
                  <th>Product/Service</th>
                  <th>Quantity</th>
                  <th>Unit</th>
                  <th>Rate</th>
                  <th>Discount %</th>
                  <th>Tax %</th>
                  <th>Amount</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <input
                        type="text"
                        className="form-control"
                        value={item.product}
                        onChange={(e) => updateItem(item.id, 'product', e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="form-control"
                        value={item.quantity}
                        onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                        style={{ minWidth: '66px' }}
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        className="form-control"
                        value={item.unit}
                        onChange={(e) => updateItem(item.id, 'unit', e.target.value)}
                        style={{ minWidth: '66px' }}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="form-control"
                        value={item.rate}
                        onChange={(e) => updateItem(item.id, 'rate', e.target.value)}
                        style={{ minWidth: '80px' }}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="form-control"
                        value={item.discount}
                        onChange={(e) => updateItem(item.id, 'discount', e.target.value)}
                        style={{ minWidth: '66px' }}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="form-control"
                        value={item.tax}
                        onChange={(e) => updateItem(item.id, 'tax', e.target.value)}
                        style={{ minWidth: '66px' }}
                        disabled={!enableTax}
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        className="form-control"
                        value={`$${item.amount.toFixed(2)}`}
                        readOnly
                        style={{ minWidth: '80px' }}
                      />
                    </td>
                    <td>
                      {items.length > 1 && (
                        <button
                          onClick={() => removeRow(item.id)}
                          className="btn btn-sm text-danger"
                        >
                          ✕
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <button
              onClick={addNewRow}
              className="btn btn-link text-primary p-0 text-decoration-none fw-semibold"
            >
              + Add New
            </button>
          </div>
        </div>

        <div className="border-bottom mb-3 pb-3 bg-white p-3 rounded shadow-sm">
          <div className="row">
            <div className="col-lg-7">
              <div className="mb-3">
                <h6 className="mb-3 fw-bold">Extra Information</h6>

                <div>
                  <ul className="nav nav-tabs mb-3">
                    <li className="nav-item">
                      <button
                        className={`nav-link ${activeTab === 'notes' ? 'active' : ''}`}
                        onClick={() => setActiveTab('notes')}
                      >
                         Add Notes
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

                  <div className="tab-content">
                    {activeTab === 'notes' && (
                      <div>
                        <label className="form-label fw-semibold">Additional Notes</label>
                        <textarea className="form-control" rows="4"></textarea>
                      </div>
                    )}

                    {activeTab === 'terms' && (
                      <div>
                        <label className="form-label fw-semibold">Terms & Conditions</label>
                        <textarea className="form-control" rows="4"></textarea>
                      </div>
                    )}

                    {activeTab === 'bank' && (
                      <div>
                        <label className="form-label fw-semibold">Account</label>
                        <select className="form-select">
                          <option>Select</option>
                          <option>Andrew - 5225655545555454 (Swiss Bank)</option>
                          <option>Mark Salween - 4654145644566 (International Bank)</option>
                          <option>Sophia Martinez - 7890123456789012 (Global Finance)</option>
                          <option>David Chen - 2345678901234567 (National Bank)</option>
                          <option>Emily Johnson - 3456789012345678 (Community Credit Union)</option>
                        </select>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="mb-3">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span className="fw-semibold">Amount</span>
                  <span className="fw-semibold">${totals.subtotal.toFixed(2)}</span>
                </div>

                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span className="fw-semibold">CGST (9%)</span>
                  <span className="fw-semibold">${totals.cgst.toFixed(2)}</span>
                </div>

                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span className="fw-semibold">SGST (9%)</span>
                  <span className="fw-semibold">${totals.sgst.toFixed(2)}</span>
                </div>

                {additionalCharges.map((charge) => (
                  <div key={charge.id} className="d-flex align-items-center justify-content-between mb-3 gap-2">
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      value={charge.name}
                      onChange={(e) => updateAdditionalCharge(charge.id, 'name', e.target.value)}
                      placeholder="Charge name"
                    />
                    <input
                      type="number"
                      className="form-control form-control-sm"
                      value={charge.amount}
                      onChange={(e) => updateAdditionalCharge(charge.id, 'amount', e.target.value)}
                      placeholder="0"
                      style={{ width: '100px' }}
                    />
                    <button
                      onClick={() => removeAdditionalCharge(charge.id)}
                      className="btn btn-sm text-danger"
                    >
                      ✕
                    </button>
                  </div>
                ))}

                <div className="mb-3">
                  <button 
                    className="btn btn-link text-primary p-0 text-decoration-none"
                    onClick={addAdditionalCharge}
                  >
                    + Add Additional Charges
                  </button>
                </div>

                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span className="fw-semibold">Discount %</span>
                  <input
                    type="number"
                    className="form-control"
                    value={globalDiscount}
                    onChange={(e) => setGlobalDiscount(parseFloat(e.target.value) || 0)}
                    style={{ width: '106px' }}
                  />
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
                  <span className="fw-semibold">${totals.roundOffAmount.toFixed(2)}</span>
                </div>

                <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                  <h6 className="fw-bold mb-0">Total ({currency})</h6>
                  <h6 className="fw-bold mb-0">${totals.finalTotal.toFixed(2)}</h6>
                </div>

                <div className="border-bottom mb-3 pb-3">
                  <h6 className="fw-semibold mb-1">Total In Words</h6>
                  <p className="mb-0">{numberToWords(Math.floor(totals.finalTotal))}</p>
                </div>

                <div className="mb-3">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Select Signature</label>
                    <select className="form-select">
                      <option>Select Signature</option>
                      <option>Adrian</option>
                      <option>Emily Clark</option>
                      <option>John Carter</option>
                      <option>Michael Johnson</option>
                      <option>Olivia Harris</option>
                    </select>
                  </div>
                  <p className="mb-2 text-center text-muted">OR</p>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Signature Name</label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="Adrian"
                  />
                </div>

                <div className="border border-dashed rounded p-3 text-center bg-light">
                  <label className="d-block mb-2 fw-semibold">
                    Upload Signature
                  </label>
                  <input type="file" className="form-control" accept="image/*" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="d-flex align-items-center justify-content-between">
          <button className="btn btn-outline-secondary">
            Cancel
          </button>
          <button onClick={handleSubmit} className="btn btn-primary">
            Save Invoice
          </button>
        </div>
      </div>
    </div>
  );
}

export default InvoiceList;