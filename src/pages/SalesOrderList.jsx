import React, { useState, useEffect, useRef } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { fetchSalesOrders, deleteSalesOrder } from '../services/api';
import { hasPermission } from '../utils/permissions';
import {
    Download, PlusCircle, Search, Filter, SortDesc, Grid3x3, GripVertical, MoreVertical, Pencil, Trash2, Send, FileDown, RotateCw, Copy, FileText, CheckCircle, Clock, AlertCircle, TrendingUp, TrendingDown, ChevronDown, Calendar, CreditCard, MessageSquare, DollarSign, Eye
} from 'lucide-react';

const SalesOrderList = () => {
    const [activeTab, setActiveTab] = useState('all');
    const [showColumnDropdown, setShowColumnDropdown] = useState(false);
    const columnDropdownRef = useRef(null);
    const columnButtonRef = useRef(null);
    const [openDropdownId, setOpenDropdownId] = useState(null);
    const [rowDropdownPos, setRowDropdownPos] = useState({ top: 0, right: 0 });
    const [visibleColumns, setVisibleColumns] = useState({
        id: true, customer: true, createdOn: true, amount: true, status: true, deliveryDate: true
    });

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchOrdersData();
        window.addEventListener('focus', fetchOrdersData);
        return () => window.removeEventListener('focus', fetchOrdersData);
    }, []);

    const fetchOrdersData = async () => {
        setLoading(true);
        try {
            const { data } = await fetchSalesOrders();
            const mapped = data.map(o => ({
                ...o,
                id: o.id,
                orderNumber: o.number || `SO-${o.id}`,
                amount: parseFloat(o.totalAmount) || 0,
                customer: o.customerSnapshot || { name: 'Unknown', email: '' },
                createdOn: o.invoiceDate ? new Date(o.invoiceDate).toLocaleDateString('en-GB') : 'N/A',
                deliveryDate: o.dueDate ? new Date(o.dueDate).toLocaleDateString('en-GB') : '-'
            }));
            setOrders(mapped);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const handleDelete = async (id) => {
        if (confirm('Delete this order?')) {
            try {
                await deleteSalesOrder(id);
                setOrders(orders.filter(o => o.id !== id));
            } catch (err) { alert("Failed to delete"); }
        }
    };

    const tabs = [
        { id: 'all', label: 'All' },
        { id: 'draft', label: 'Draft' },
        { id: 'confirmed', label: 'Confirmed' },
        { id: 'shipped', label: 'Shipped' },
        { id: 'delivered', label: 'Delivered' },
        { id: 'cancelled', label: 'Cancelled' }
    ];

    const getStatusBadge = (status) => {
        const config = {
            'delivered': { class: 'badge bg-success', label: 'Delivered' },
            'shipped': { class: 'badge bg-info', label: 'Shipped' },
            'confirmed': { class: 'badge bg-primary', label: 'Confirmed' },
            'cancelled': { class: 'badge bg-danger', label: 'Cancelled' },
            'draft': { class: 'badge bg-secondary', label: 'Draft' }
        };
        const c = config[status] || config['draft'];
        return <span className={c.class}>{c.label}</span>;
    };

    const filteredOrders = activeTab === 'all' ? orders : orders.filter(o => o.status === activeTab);

    return (
        <div className="min-vh-100 bg-light">
            <div className="container-fluid p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h1 className="h3 fw-bold mb-0">Sales Orders</h1>
                    {hasPermission('sales_orders', 'create') && (
                        <button className="btn btn-primary" onClick={() => window.location.href = "/sales-orders/create"}>
                            <PlusCircle size={16} className="me-2" /> New Order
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
                            <div className="col-md-6"><div className="input-group"><span className="input-group-text bg-white"><Search size={18} /></span><input className="form-control border-start-0" placeholder="Search orders..." /></div></div>
                            <div className="col-md-6 text-end"><button className="btn btn-outline-secondary"><Filter size={16} className="me-2" />Filter</button></div>
                        </div>
                    </div>
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th className="ps-4">Order #</th>
                                        <th>Customer</th>
                                        <th>Date</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                        <th>Delivery Date</th>
                                        <th>Billed By</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredOrders.map(o => (
                                        <tr key={o.id}>
                                            <td className="ps-4 fw-semibold">{o.orderNumber}</td>
                                            <td>{o.customer.name}</td>
                                            <td>{o.createdOn}</td>
                                            <td>${o.amount.toLocaleString()}</td>
                                            <td>{getStatusBadge(o.status)}</td>
                                            <td>{o.deliveryDate}</td>
                                            <td className="small text-muted">{o.billedBy}</td>
                                            <td>
                                                <button className="btn btn-sm" onClick={(e) => {
                                                    const rect = e.currentTarget.getBoundingClientRect();
                                                    setRowDropdownPos({ top: rect.bottom, right: window.innerWidth - rect.right });
                                                    setOpenDropdownId(openDropdownId === o.id ? null : o.id);
                                                }}><MoreVertical size={16} /></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {filteredOrders.length === 0 && <div className="text-center py-5"><FileText size={48} className="text-muted mb-2" /><p>No orders found</p></div>}
                        </div>
                    </div>
                </div>
            </div>

            {openDropdownId && (() => {
                const o = orders.find(x => x.id === openDropdownId);
                return (
                    <ul className="dropdown-menu show shadow-sm" style={{ position: 'fixed', top: `${rowDropdownPos.top}px`, right: `${rowDropdownPos.right}px`, zIndex: 9999 }}>
                        <li><button className="dropdown-item" onClick={() => window.location.href = `/sales-orders/view?id=${o.id}`}><Eye size={14} className="me-2" /> View</button></li>
                        {hasPermission('sales_orders', 'update') && (
                            <li><button className="dropdown-item" onClick={() => window.location.href = `/sales-orders/create?id=${o.id}`}><Pencil size={14} className="me-2" /> Edit</button></li>
                        )}
                        {hasPermission('sales_orders', 'delete') && (
                            <li><button className="dropdown-item text-danger" onClick={() => handleDelete(o.id)}><Trash2 size={14} className="me-2" /> Delete</button></li>
                        )}
                    </ul>
                );
            })()}
        </div>
    );
};

export default SalesOrderList;
