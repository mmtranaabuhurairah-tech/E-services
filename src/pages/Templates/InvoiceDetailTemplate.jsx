import React, { useState } from 'react';
import { Download, Mail, Printer, Eye, ArrowLeft, QrCode } from 'lucide-react';

function InvoiceDetailTemplate() {
  const [invoiceData] = useState({
    invoiceNumber: 'INV-215654',
    referenceNumber: '1254569',
    issueDate: '25 Jan 2025',
    dueDate: '31 Jan 2025',
    status: 'Due in 6 days',
    recurring: 'Monthly',
    
    billingFrom: {
      company: 'Kanakku Invoice Management',
      address: '15 Hodges Mews, High Wycombe HP12 3JL, United Kingdom',
      phone: '+1 54684 75845',
      email: 'info@example.com',
      gst: '243E45767889'
    },
    
    billingTo: {
      company: 'Timesquare Tech',
      address: '299 Star Trek Drive, Florida, 3240 USA',
      phone: '+1 54684 75845',
      email: 'info@example.com',
      gst: '243E45767889'
    },
    
    items: [
      { id: 1, name: 'T-Shirt', quantity: 2, unit: 'Pcs', rate: 200.00, discount: 10, tax: 18, amount: 396.00 },
      { id: 2, name: 'Office Chair', quantity: 1, unit: 'Pcs', rate: 350.00, discount: 5, tax: 18, amount: 365.75 },
      { id: 3, name: 'LED Monitor', quantity: 1, unit: 'Pcs', rate: 389.00, discount: 2, tax: 18, amount: 398.90 },
      { id: 4, name: 'Smartphone', quantity: 4, unit: 'Pcs', rate: 100.00, discount: 10, tax: 18, amount: 396.00 }
    ],
    
    bankDetails: {
      bankName: 'ABC Bank',
      accountNumber: '762455973212',
      ifscCode: 'ABC0001345',
      paymentReference: 'INV-20250202-001'
    },
    
    totals: {
      amount: 1793.12,
      cgst: 18,
      sgst: 18,
      discount: 18,
      total: 1972.43
    },
    
    signature: {
      name: 'Ted M. Davis',
      designation: 'Manager'
    },
    
    notes: 'All charges are final and include applicable taxes, fees, and additional costs',
    terms: 'The Payment must be returned in the same condition.'
  });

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

  return (
    <div className="min-vh-100 bg-light p-4">
      {/* Header Actions */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-2">
          <button className="btn btn-link text-dark text-decoration-none d-flex align-items-center gap-2">
            <ArrowLeft size={20} /> Invoice (Admin)
          </button>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary d-flex align-items-center gap-2">
            <Download size={18} /> Download PDF
          </button>
          <button className="btn btn-outline-secondary d-flex align-items-center gap-2">
            <Mail size={18} /> Send Email
          </button>
          <button className="btn btn-outline-secondary d-flex align-items-center gap-2">
            <Printer size={18} /> Print
          </button>
          <button className="btn btn-primary d-flex align-items-center gap-2">
            <Eye size={18} /> View Details
          </button>
        </div>
      </div>

      {/* Invoice Container */}
      <div className="bg-white rounded shadow-sm p-5" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header Section */}
        <div className="d-flex justify-content-between align-items-start mb-5">
          <div>
            <h1 className="h2 fw-bold mb-2">Invoice</h1>
            <p className="mb-0 fw-semibold">{invoiceData.billingFrom.company}</p>
            <p className="mb-0 text-muted small">{invoiceData.billingFrom.address}</p>
          </div>
          <div className="text-end">
            <div className="d-flex align-items-center justify-content-end gap-2 mb-2">
              <div className="bg-gradient rounded-circle d-flex align-items-center justify-content-center" 
                   style={{ width: '50px', height: '50px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                <span className="text-white fw-bold">K</span>
              </div>
              <h3 className="h4 fw-bold mb-0" style={{ color: '#667eea' }}>Kanakku</h3>
            </div>
            <span className="badge bg-danger text-white px-3 py-2">{invoiceData.status}</span>
          </div>
        </div>

        {/* Invoice Details & Billing Section */}
        <div className="row mb-5">
          <div className="col-md-4">
            <h6 className="fw-bold mb-3">Invoice Details</h6>
            <div className="mb-2">
              <span className="text-muted small d-block">Invoice Number</span>
              <span className="fw-semibold">{invoiceData.invoiceNumber}</span>
            </div>
            <div className="mb-2">
              <span className="text-muted small d-block">Issued On</span>
              <span className="fw-semibold">{invoiceData.issueDate}</span>
            </div>
            <div className="mb-2">
              <span className="text-muted small d-block">Due Date</span>
              <span className="fw-semibold">{invoiceData.dueDate}</span>
            </div>
            <div className="mb-2">
              <span className="text-muted small d-block">Recurring Invoice</span>
              <span className="fw-semibold">{invoiceData.recurring}</span>
            </div>
          </div>

          <div className="col-md-4">
            <h6 className="fw-bold mb-3">Billing From</h6>
            <p className="mb-1 fw-semibold">{invoiceData.billingFrom.company}</p>
            <p className="mb-1 small text-muted">{invoiceData.billingFrom.address}</p>
            <p className="mb-1 small text-muted">Phone: {invoiceData.billingFrom.phone}</p>
            <p className="mb-1 small text-muted">Email: {invoiceData.billingFrom.email}</p>
            <p className="mb-0 small text-muted">GST: {invoiceData.billingFrom.gst}</p>
          </div>

          <div className="col-md-4">
            <div className="border rounded p-3 bg-light">
              <h6 className="fw-bold mb-3">Billing To</h6>
              <div className="d-flex align-items-start gap-3">
                <div className="bg-dark text-white rounded d-flex align-items-center justify-content-center" 
                     style={{ width: '40px', height: '40px', minWidth: '40px' }}>
                  <span className="fw-bold">T</span>
                </div>
                <div>
                  <p className="mb-1 fw-semibold">{invoiceData.billingTo.company}</p>
                  <p className="mb-1 small text-muted">{invoiceData.billingTo.address}</p>
                  <p className="mb-1 small text-muted">Phone: {invoiceData.billingTo.phone}</p>
                  <p className="mb-1 small text-muted">Email: {invoiceData.billingTo.email}</p>
                  <p className="mb-0 small text-muted">GST: {invoiceData.billingTo.gst}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="mb-5">
          <h6 className="fw-bold mb-3">Product / Service Items</h6>
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Product/Service</th>
                  <th className="text-center">Quantity</th>
                  <th className="text-center">Unit</th>
                  <th className="text-end">Rate</th>
                  <th className="text-center">Discount</th>
                  <th className="text-center">Tax</th>
                  <th className="text-end">Amount</th>
                </tr>
              </thead>
              <tbody>
                {invoiceData.items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td className="text-center">{item.quantity}</td>
                    <td className="text-center">{item.unit}</td>
                    <td className="text-end">${item.rate.toFixed(2)}</td>
                    <td className="text-center">{item.discount}%</td>
                    <td className="text-center">{item.tax}%</td>
                    <td className="text-end fw-semibold">${item.amount.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="row">
          <div className="col-md-6">
            {/* QR Code & Bank Details */}
            <div className="border rounded p-3 mb-4">
              <div className="d-flex gap-4">
                <div>
                  <p className="small fw-semibold mb-2 d-flex align-items-center gap-2">
                    <QrCode size={16} /> Scan to pay
                  </p>
                  <div className="border rounded p-2 bg-white d-flex align-items-center justify-content-center" style={{ width: '120px', height: '120px' }}>
                    <QrCode size={100} strokeWidth={1} />
                  </div>
                </div>
                <div className="flex-fill">
                  <h6 className="fw-bold mb-3">Bank Details</h6>
                  <p className="mb-1 small"><span className="text-muted">Bank Name:</span> <span className="fw-semibold">{invoiceData.bankDetails.bankName}</span></p>
                  <p className="mb-1 small"><span className="text-muted">Account Number:</span> <span className="fw-semibold">{invoiceData.bankDetails.accountNumber}</span></p>
                  <p className="mb-1 small"><span className="text-muted">IFSC Code:</span> <span className="fw-semibold">{invoiceData.bankDetails.ifscCode}</span></p>
                  <p className="mb-0 small"><span className="text-muted">Payment Reference:</span> <span className="fw-semibold">{invoiceData.bankDetails.paymentReference}</span></p>
                </div>
              </div>
            </div>

            {/* Terms and Notes */}
            <div className="mb-4">
              <h6 className="fw-bold mb-2">Terms and Conditions</h6>
              <p className="small text-muted mb-0">{invoiceData.terms}</p>
            </div>

            <div>
              <h6 className="fw-bold mb-2">Notes</h6>
              <p className="small text-muted mb-0">{invoiceData.notes}</p>
            </div>
          </div>

          <div className="col-md-6">
            {/* Totals */}
            <div className="border rounded p-4 bg-light">
              <div className="d-flex justify-content-between mb-3">
                <span className="fw-semibold">Amount</span>
                <span className="fw-semibold">${invoiceData.totals.amount.toFixed(2)}</span>
              </div>
              
              <div className="d-flex justify-content-between mb-3">
                <span className="fw-semibold">CGST (9%)</span>
                <span className="fw-semibold">${invoiceData.totals.cgst.toFixed(2)}</span>
              </div>
              
              <div className="d-flex justify-content-between mb-3">
                <span className="fw-semibold">SGST (9%)</span>
                <span className="fw-semibold">${invoiceData.totals.sgst.toFixed(2)}</span>
              </div>
              
              <div className="d-flex justify-content-between mb-4 pb-3 border-bottom">
                <span className="fw-semibold text-danger">Discount</span>
                <span className="fw-semibold text-danger">-${invoiceData.totals.discount.toFixed(2)}</span>
              </div>
              
              <div className="d-flex justify-content-between mb-4 pb-3 border-bottom">
                <h5 className="fw-bold mb-0">Total (USD)</h5>
                <h5 className="fw-bold mb-0">${invoiceData.totals.total.toFixed(2)}</h5>
              </div>
              
              <div className="mb-4">
                <h6 className="fw-semibold mb-2">Total In Words</h6>
                <p className="small text-muted mb-0">{numberToWords(Math.floor(invoiceData.totals.total))}</p>
              </div>

              {/* Signature */}
              <div className="text-end mt-5 pt-4">
                <div className="mb-2">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='60'%3E%3Ctext x='0' y='40' font-family='Brush Script MT, cursive' font-size='32' fill='%23333'%3ETed M. Davis%3C/text%3E%3C/svg%3E" 
                       alt="Signature" 
                       style={{ maxWidth: '150px' }} />
                </div>
                <p className="mb-0 fw-semibold">{invoiceData.signature.name}</p>
                <p className="small text-muted mb-0">{invoiceData.signature.designation}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-5 pt-4 border-top">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <p className="mb-0 fw-semibold">{invoiceData.billingFrom.company}</p>
              <p className="mb-0 small text-muted">{invoiceData.billingFrom.address}</p>
            </div>
            <div className="d-flex align-items-center gap-2">
              <div className="bg-gradient rounded-circle d-flex align-items-center justify-content-center" 
                   style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                <span className="text-white fw-bold">K</span>
              </div>
              <h4 className="h5 fw-bold mb-0" style={{ color: '#667eea' }}>Kanakku</h4>
            </div>
          </div>
          <p className="small text-muted mt-3 mb-0">© 2025 Kanakku. All Rights Reserved | Version: 1.2.8</p>
        </div>
      </div>
    </div>
  );
}

export default InvoiceDetailTemplate;