import React from 'react';
import { Download, Mail, Printer, ArrowLeft, QrCode, FileText, Calendar, Clock, Building2, User, ShoppingCart, CreditCard } from 'lucide-react';

function InvoiceDetailTemplateone({ invoice, totals }) {
  if (!invoice) return null;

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
    <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200" id="invoice-content">
      <div className="p-10">
        {/* Header Section */}
        <div className="flex justify-between items-start mb-10 pb-6 border-b-2 border-gray-200">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-16 h-16 bg-black rounded-lg flex items-center justify-center shadow-md">
                <FileText className="text-white" size={32} />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-black" style={{ fontSize: '2.5rem' }}>
                  {invoice.type === 'quotation' ? 'Quotation' : invoice.type === 'sales_order' ? 'Sales Order' : 'Invoice'}
                </h1>
                <p className="text-gray-600 text-sm">{invoice.company?.companyName || "Mighty Media Tech"}</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm max-w-sm">{invoice.company?.streetAddress || "123 Business Street, NY 10001"}</p>
          </div>
          <div className="text-end">
            <div className="inline-flex items-center gap-2 px-5 py-3 bg-black text-white rounded-lg shadow-md mb-4" style={{ backgroundColor: '#000', color: '#fff' }}>
              <Clock size={18} />
              <p className="text-sm font-semibold mb-0">{invoice.status.toUpperCase()}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-xs text-gray-500 mb-1 font-bold">
                {invoice.type === 'quotation' ? 'Quotation' : invoice.type === 'sales_order' ? 'Order' : 'Invoice'} Number
              </p>
              <p className="text-2xl font-bold text-black mb-0">{invoice.id}</p>
            </div>
          </div>
        </div>

        {/* Invoice Details & Billing Section */}
        <div className="row g-4 mb-10">
          <div className="col-md-4">
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 h-100">
              <h6 className="font-bold text-black mb-4 flex items-center gap-2">
                <FileText size={20} /> {invoice.type === 'quotation' ? 'Quotation' : invoice.type === 'sales_order' ? 'Order' : 'Invoice'} Details
              </h6>
              <div className="space-y-3">
                <div>
                  <span className="text-xs text-gray-500 flex items-center gap-1 mb-1">
                    <Calendar size={14} /> Issue Date
                  </span>
                  <span className="font-semibold text-gray-800">{invoice.createdOn}</span>
                </div>
                <div>
                  <span className="text-xs text-gray-500 flex items-center gap-1 mb-1">
                    <Calendar size={14} /> Due Date
                  </span>
                  <span className="font-semibold text-gray-800">{invoice.dueDate || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-xs text-gray-500 block mb-1">Payment Mode</span>
                  <span className="inline-block px-3 py-1 bg-black text-white rounded text-sm font-medium" style={{ backgroundColor: '#000', color: '#fff' }}>{invoice.paymentMode}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 h-100">
              <h6 className="font-bold text-black mb-4 flex items-center gap-2">
                <Building2 size={20} /> Billing From
              </h6>
              <div className="space-y-1">
                <p className="font-semibold text-gray-800 mb-1">{invoice.company?.companyName || "Mighty Media Tech"}</p>
                <p className="text-sm text-gray-600 mb-1">{invoice.company?.phone || "+1 (555) 001-2233"}</p>
                <p className="text-sm text-gray-600 mb-0">{invoice.company?.email || "billing@mightymedia.com"}</p>
                <p className="text-xs text-gray-500 mt-2">VAT/Tax ID: {invoice.company?.taxId || "N/A"}</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 h-100">
              <h6 className="font-bold text-black mb-4 flex items-center gap-2">
                <User size={20} /> Billing To
              </h6>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center font-bold text-lg shadow-md" style={{ backgroundColor: '#000', color: '#fff', minWidth: '48px' }}>
                  {invoice.customer?.name?.charAt(0) || 'C'}
                </div>
                <div className="overflow-hidden">
                  <p className="font-semibold text-gray-800 mb-1">{invoice.customer?.name}</p>
                  <p className="text-sm text-gray-600 mb-1">{invoice.customer?.phone}</p>
                  <p className="text-sm text-gray-600 mb-0">{invoice.customer?.email}</p>
                </div>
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
            <table className="table table-hover m-0">
              <thead className="table-dark">
                <tr>
                  <th className="px-4 py-3 text-sm">#</th>
                  <th className="px-4 py-3 text-sm">Product/Service</th>
                  <th className="px-4 py-3 text-center text-sm">Qty</th>
                  <th className="px-4 py-3 text-end text-sm">Rate</th>
                  <th className="px-4 py-3 text-end text-sm">Amount</th>
                </tr>
              </thead>
              <tbody>
                {invoice.items?.map((item, index) => (
                  <tr key={index}>
                    <td className="px-4 py-4 text-gray-600">{index + 1}</td>
                    <td className="px-4 py-4 font-medium text-gray-800">{item.product}</td>
                    <td className="px-4 py-4 text-center text-gray-600">{item.quantity}</td>
                    <td className="px-4 py-4 text-end text-gray-600">${item.rate.toFixed(2)}</td>
                    <td className="px-4 py-4 text-right font-semibold text-gray-800 text-end">${item.amount.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="row g-4">
          <div className="col-md-6">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-4 h-100">
              <div className="flex gap-4">
                <div className="flex-1">
                  <h6 className="font-bold text-black mb-4 flex items-center gap-2">
                    <CreditCard size={20} /> Bank Details
                  </h6>
                  <div className="space-y-2 small">
                    <div className="d-flex justify-content-between">
                      <span className="text-gray-600">Company:</span>
                      <span className="font-semibold text-gray-800">{invoice.company?.companyName}</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="text-gray-600">Account:</span>
                      <span className="font-semibold text-gray-800">{invoice.bankAccount || "Check Invoice"}</span>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold mb-2 text-gray-700">Scan to Pay</p>
                  <div className="bg-white p-2 border rounded shadow-sm">
                    <QrCode size={64} className="text-gray-700" />
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-top">
                <h6 className="font-bold text-black mb-2 small">Notes</h6>
                <p className="text-xs text-gray-600 mb-0">{invoice.notes || "N/A"}</p>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 h-100">
              <div className="space-y-3">
                <div className="d-flex justify-content-between align-items-center pb-2 border-bottom border-gray-300">
                  <span className="font-semibold text-gray-700">Subtotal</span>
                  <span className="font-semibold text-gray-800">${totals.subtotal.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between align-items-center pb-2 border-bottom border-gray-300">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-semibold text-gray-800">${totals.tax.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between align-items-center py-4 bg-dark text-white rounded-lg px-4 shadow-md" style={{ backgroundColor: '#000', color: '#fff' }}>
                  <h5 className="text-lg font-bold mb-0">Total Due</h5>
                  <h4 className="text-2xl font-bold mb-0">${invoice.amount.toFixed(2)}</h4>
                </div>
                <div className="pt-2">
                  <p className="text-xs text-gray-600 italic mb-0">Total In Words: {numberToWords(Math.floor(invoice.amount))}</p>
                </div>
                {/* Signature */}
                <div className="text-end mt-4 pt-3">
                  <div className="d-inline-block border-bottom-2 border-gray-400 mb-2">
                    {invoice.signatureUrl ? (
                      <img src={invoice.signatureUrl} alt="Signature" style={{ maxHeight: '50px' }} />
                    ) : (
                      <span className="font-cursive" style={{ fontFamily: 'cursive', fontSize: '1.2rem' }}>{invoice.signatureName || "Manager"}</span>
                    )}
                  </div>
                  <p className="font-bold text-gray-800 mb-0 small">{invoice.signatureName || "Authorized Manager"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvoiceDetailTemplateone;
