import React, { useState } from 'react';
import { Download, Mail, Printer, Eye, ArrowLeft, QrCode, FileText, Calendar, Clock, Building2, User, ShoppingCart, CreditCard } from 'lucide-react';

function InvoiceDetailTemplateone() {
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
      billingTo: {
      company: 'itc',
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

  const downloadPDF = () => {
    const printContent = document.getElementById('invoice-content');
    const originalContent = document.body.innerHTML;
    
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = printContent.innerHTML;
    document.body.innerHTML = tempDiv.innerHTML;
    
    window.print();
    
    document.body.innerHTML = originalContent;
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header Actions */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className="flex justify-between items-center bg-white rounded-lg shadow-sm p-4 border border-gray-200">
          <button className="flex items-center gap-2 text-gray-700 hover:text-black transition-colors font-medium">
            <ArrowLeft size={20} /> Back to Invoices
          </button>
          <div className="flex gap-3">
            <button 
              onClick={downloadPDF}
              className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-all shadow-sm">
              <Download size={18} /> Download PDF
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all">
              <Mail size={18} /> Send Email
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all">
              <Printer size={18} /> Print
            </button>
          </div>
        </div>
      </div>

      {/* Invoice Container */}
      <div id="invoice-content" className="max-w-6xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
        <div className="p-10">
          {/* Header Section */}
          <div className="flex justify-between items-start mb-10 pb-6 border-b-2 border-gray-200">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 bg-black rounded-lg flex items-center justify-center shadow-md">
                  <FileText className="text-white" size={32} />
                </div>
                <div>
                  <h1 className="text-4xl font-bold text-black">Invoice</h1>
                  <p className="text-gray-600 text-sm">{invoiceData.billingFrom.company}</p>
                </div>
              </div>
              <p className="text-gray-500 text-sm max-w-sm">{invoiceData.billingFrom.address}</p>
            </div>
            <div className="text-right">
              <div className="inline-flex items-center gap-2 px-5 py-3 bg-black text-white rounded-lg shadow-md mb-4">
                <Clock size={18} />
                <p className="text-sm font-semibold">{invoiceData.status}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="text-xs text-gray-500 mb-1">Invoice Number</p>
                <p className="text-2xl font-bold text-black">{invoiceData.invoiceNumber}</p>
              </div>
            </div>
          </div>

          {/* Invoice Details & Billing Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <h6 className="font-bold text-black mb-4 flex items-center gap-2">
                <FileText size={20} /> Invoice Details
              </h6>
              <div className="space-y-3">
                <div>
                  <span className="text-xs text-gray-500 flex items-center gap-1 mb-1">
                    <Calendar size={14} /> Issue Date
                  </span>
                  <span className="font-semibold text-gray-800">{invoiceData.issueDate}</span>
                </div>
                <div>
                  <span className="text-xs text-gray-500 flex items-center gap-1 mb-1">
                    <Calendar size={14} /> Due Date
                  </span>
                  <span className="font-semibold text-gray-800">{invoiceData.dueDate}</span>
                </div>
                <div>
                  <span className="text-xs text-gray-500 block mb-1">Recurring</span>
                  <span className="inline-block px-3 py-1 bg-black text-white rounded text-sm font-medium">{invoiceData.recurring}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <h6 className="font-bold text-black mb-4 flex items-center gap-2">
                <Building2 size={20} /> Billing From
              </h6>
              <div className="space-y-1">
                <p className="font-semibold text-gray-800">{invoiceData.billingFrom.company}</p>
                <p className="text-sm text-gray-600">{invoiceData.billingFrom.phone}</p>
                <p className="text-sm text-gray-600">{invoiceData.billingFrom.email}</p>
                <p className="text-xs text-gray-500 mt-2">GST: {invoiceData.billingFrom.gst}</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <h6 className="font-bold text-black mb-4 flex items-center gap-2">
                <User size={20} /> Billing To
              </h6>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center font-bold text-lg shadow-md">
                  T
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">{invoiceData.billingTo.company}</p>
                  <p className="text-sm text-gray-600 mt-1">{invoiceData.billingTo.phone}</p>
                  <p className="text-sm text-gray-600">{invoiceData.billingTo.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Items Table */}
          <div className="mb-10">
            <h6 className="font-bold text-black mb-4 text-lg flex items-center gap-2">
              <ShoppingCart size={22} /> Product / Service Items
            </h6>
            <div className="overflow-hidden rounded-lg border border-gray-200">
              <table className="w-full">
                <thead>
                  <tr className="bg-black text-white">
                    <th className="px-4 py-4 text-left text-sm font-semibold">#</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold">Product/Service</th>
                    <th className="px-4 py-4 text-center text-sm font-semibold">Qty</th>
                    <th className="px-4 py-4 text-center text-sm font-semibold">Unit</th>
                    <th className="px-4 py-4 text-right text-sm font-semibold">Rate</th>
                    <th className="px-4 py-4 text-center text-sm font-semibold">Disc %</th>
                    <th className="px-4 py-4 text-center text-sm font-semibold">Tax %</th>
                    <th className="px-4 py-4 text-right text-sm font-semibold">Amount</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {invoiceData.items.map((item, index) => (
                    <tr key={item.id} className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-gray-50' : ''}`}>
                      <td className="px-4 py-4 text-gray-600">{item.id}</td>
                      <td className="px-4 py-4 font-medium text-gray-800">{item.name}</td>
                      <td className="px-4 py-4 text-center text-gray-600">{item.quantity}</td>
                      <td className="px-4 py-4 text-center text-gray-600">{item.unit}</td>
                      <td className="px-4 py-4 text-right text-gray-600">${item.rate.toFixed(2)}</td>
                      <td className="px-4 py-4 text-center text-gray-600">{item.discount}%</td>
                      <td className="px-4 py-4 text-center text-gray-600">{item.tax}%</td>
                      <td className="px-4 py-4 text-right font-semibold text-gray-800">${item.amount.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              {/* Bank Details with QR */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-6">
                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <p className="text-sm font-semibold mb-3 flex items-center gap-2 text-gray-700">
                      <QrCode size={16} /> Scan to Pay
                    </p>
                    <div className="bg-white rounded-lg p-3 border border-gray-300 shadow-sm">
                      <QrCode size={100} strokeWidth={1.5} className="text-gray-700" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h6 className="font-bold text-black mb-4 flex items-center gap-2">
                      <CreditCard size={20} /> Bank Details
                    </h6>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Bank Name:</span>
                        <span className="text-sm font-semibold text-gray-800">{invoiceData.bankDetails.bankName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Account:</span>
                        <span className="text-sm font-semibold text-gray-800">{invoiceData.bankDetails.accountNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">IFSC:</span>
                        <span className="text-sm font-semibold text-gray-800">{invoiceData.bankDetails.ifscCode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Reference:</span>
                        <span className="text-sm font-semibold text-gray-800">{invoiceData.bankDetails.paymentReference}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Terms and Notes */}
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 mb-4">
                <h6 className="font-bold text-black mb-2">Terms and Conditions</h6>
                <p className="text-sm text-gray-600">{invoiceData.terms}</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <h6 className="font-bold text-black mb-2">Notes</h6>
                <p className="text-sm text-gray-600">{invoiceData.notes}</p>
              </div>
            </div>

            <div>
              {/* Totals */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-gray-300">
                    <span className="font-semibold text-gray-700">Amount</span>
                    <span className="font-semibold text-gray-800">${invoiceData.totals.amount.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center pb-4 border-b border-gray-300">
                    <span className="font-semibold text-gray-700">Discount</span>
                    <span className="font-semibold text-gray-700">-${invoiceData.totals.discount.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-4 bg-black text-white rounded-lg px-4 shadow-md">
                    <h5 className="text-lg font-bold">Total (USD)</h5>
                    <h5 className="text-2xl font-bold">${invoiceData.totals.total.toFixed(2)}</h5>
                  </div>
                  
                  <div className="pt-4">
                    <h6 className="font-semibold text-gray-700 mb-2">Total In Words</h6>
                    <p className="text-sm text-gray-600 italic">{numberToWords(Math.floor(invoiceData.totals.total))}</p>
                  </div>

                  {/* Signature */}
                  <div className="text-right mt-8 pt-6 border-t border-gray-300">
                    <div className="mb-3">
                      <div className="inline-block border-b-2 border-gray-400 pb-2 mb-2">
                        <svg width="150" height="50" xmlns="http://www.w3.org/2000/svg">
                          <text x="0" y="35" fontFamily="cursive" fontSize="24" fill="#1f2937">Ted M. Davis</text>
                        </svg>
                      </div>
                    </div>
                    <p className="font-semibold text-gray-800">{invoiceData.signature.name}</p>
                    <p className="text-sm text-gray-600">{invoiceData.signature.designation}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-10 pt-6 border-t-2 border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-gray-800">{invoiceData.billingFrom.company}</p>
                <p className="text-sm text-gray-600">{invoiceData.billingFrom.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center shadow-md">
                  <span className="text-white font-bold text-lg">K</span>
                </div>
                <h4 className="text-xl font-bold text-black">Kanakku</h4>
              </div>
            </div>
            <p className="text-xs text-gray-500 text-center mt-4">© 2025 Kanakku. All Rights Reserved | Version: 1.2.8</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvoiceDetailTemplateone