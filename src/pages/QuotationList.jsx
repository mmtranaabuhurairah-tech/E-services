import React, { useState, useEffect, useRef } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { fetchQuotations, deleteQuotation } from '../services/api';
import { hasPermission } from '../utils/permissions';
import {
  Download, PlusCircle, Search, Filter, SortDesc, Grid3x3, GripVertical, MoreVertical, Pencil, Trash2, Send, FileDown, RotateCw, Copy, FileText, CheckCircle, Clock, AlertCircle, TrendingUp, TrendingDown, ChevronDown, Calendar, CreditCard, MessageSquare, DollarSign, Eye
} from 'lucide-react';

const QuotationList = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [rowDropdownPos, setRowDropdownPos] = useState({ top: 0, right: 0 });
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchQuotesData();
    window.addEventListener('focus', fetchQuotesData);
    return () => window.removeEventListener('focus', fetchQuotesData);
  }, []);

  const fetchQuotesData = async () => {
    setLoading(true);
    try {
      const { data } = await fetchQuotations();
      const mapped = data.map(q => ({
        ...q,
        id: q.id,
        quotationNumber: q.number || `QT-${q.id}`,
        amount: parseFloat(q.totalAmount) || 0,
        customer: q.customerSnapshot || { name: 'Unknown', email: '' },
        createdOn: q.invoiceDate ? new Date(q.invoiceDate).toLocaleDateString('en-GB') : 'N/A'
      }));
      setQuotes(mapped);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this quotation?')) {
      try {
        await deleteQuotation(id);
        setQuotes(quotes.filter(q => q.id !== id));
      } catch (err) { alert("Failed to delete"); }
    }
  };

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'draft', label: 'Draft' },
    { id: 'sent', label: 'Sent' },
    { id: 'accepted', label: 'Accepted' },
    { id: 'declined', label: 'Declined' }
  ];

  const getStatusBadge = (status) => {
    const config = {
      'accepted': { class: 'badge bg-success', label: 'Accepted' },
      'sent': { class: 'badge bg-info', label: 'Sent' },
      'declined': { class: 'badge bg-danger', label: 'Declined' },
      'draft': { class: 'badge bg-secondary', label: 'Draft' }
    };
    const c = config[status] || config['draft'];
    return <span className={c.class}>{c.label}</span>;
  };

  const filteredQuotes = activeTab === 'all' ? quotes : quotes.filter(q => q.status === activeTab);

  return (
    <div className="min-vh-100 bg-light">
      <div className="container-fluid p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="h3 fw-bold mb-0">Quotations & Estimates</h1>
          {hasPermission('quotations', 'create') && (
            <button className="btn btn-primary" onClick={() => window.location.href = "/quotations/create"}>
              <PlusCircle size={16} className="me-2" /> New Quotation
            </button>
          )}
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-header bg-white border-0">
            <ul className="nav nav-tabs card-header-tabs border-0">
              {tabs.map(tab => (
                <li key={tab.id} className="nav-item">
                  <button className={`nav-link ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}>{tab.label}</button>
                </li>
              ))}
            </ul>
          </div>
          <div className="card-body border-bottom">
            <div className="row g-3 align-items-center">
              <div className="col-md-6"><div className="input-group"><span className="input-group-text bg-white"><Search size={18} /></span><input className="form-control border-start-0" placeholder="Search quotes..." /></div></div>
              <div className="col-md-6 text-end"><button className="btn btn-outline-secondary"><Filter size={16} className="me-2" />Filter</button></div>
            </div>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="ps-4">Quotation #</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Billed By</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredQuotes.map(q => (
                    <tr key={q.id}>
                      <td className="ps-4 fw-semibold">{q.quotationNumber}</td>
                      <td>{q.customer.name}</td>
                      <td>{q.createdOn}</td>
                      <td>${q.amount.toLocaleString()}</td>
                      <td>{getStatusBadge(q.status)}</td>
                      <td className="small text-muted">{q.billedBy}</td>
                      <td>
                        <button className="btn btn-sm" onClick={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          setRowDropdownPos({ top: rect.bottom, right: window.innerWidth - rect.right });
                          setOpenDropdownId(openDropdownId === q.id ? null : q.id);
                        }}><MoreVertical size={16} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredQuotes.length === 0 && <div className="text-center py-5"><FileText size={48} className="text-muted mb-2" /><p>No quotations found</p></div>}
            </div>
          </div>
        </div>
      </div>

      {openDropdownId && (() => {
        const q = quotes.find(x => x.id === openDropdownId);
        return (
          <ul className="dropdown-menu show shadow-sm" style={{ position: 'fixed', top: `${rowDropdownPos.top}px`, right: `${rowDropdownPos.right}px`, zIndex: 9999 }}>
            <li><button className="dropdown-item" onClick={() => window.location.href = `/quotations/view?id=${q.id}`}><Eye size={14} className="me-2" /> View</button></li>
            {hasPermission('quotations', 'update') && (
              <li><button className="dropdown-item" onClick={() => window.location.href = `/quotations/create?id=${q.id}`}><Pencil size={14} className="me-2" /> Edit</button></li>
            )}
            {hasPermission('quotations', 'delete') && (
              <li><button className="dropdown-item text-danger" onClick={() => handleDelete(q.id)}><Trash2 size={14} className="me-2" /> Delete</button></li>
            )}
          </ul>
        );
      })()}
    </div>
  );
};

export default QuotationList;
