import React, { useState, useEffect } from 'react';
import { fetchDeliveryChallans, deleteDeliveryChallan } from '../services/api';
import { hasPermission } from '../utils/permissions';
import {
    Download, PlusCircle, Search, Filter, Truck, MoreVertical, Pencil, Trash2, Send, FileText, ChevronDown, Calendar, Eye, Mail, MessageCircle
} from 'lucide-react';
import { sendDocumentEmail } from '../services/api';

const DeliveryChallanList = () => {
    const [challans, setChallans] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [sendingEmailId, setSendingEmailId] = useState(null);

    useEffect(() => {
        loadChallans();
    }, []);

    const loadChallans = async () => {
        setIsLoading(true);
        try {
            const { data } = await fetchDeliveryChallans();
            setChallans(data || []);
        } catch (error) {
            console.error('Error fetching challans:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this challan?')) {
            try {
                await deleteDeliveryChallan(id);
                setChallans(challans.filter(c => c.id !== id));
            } catch (error) {
                alert('Error deleting challan');
            }
        }
    };

    const handleSendEmail = async (challan) => {
        const customerEmail = challan.customerSnapshot?.email;
        if (!customerEmail) {
            alert('Customer email not found!');
            return;
        }

        setSendingEmailId(challan.id);
        try {
            await sendDocumentEmail(challan.id, {
                recipientEmail: customerEmail,
                recipientName: challan.customerSnapshot?.name
            });
            alert(`Delivery Challan sent to ${customerEmail}`);
        } catch (error) {
            console.error('Error sending email:', error);
            alert('Failed to send email.');
        } finally {
            setSendingEmailId(null);
        }
    };

    const handleWhatsApp = (challan) => {
        const customerPhone = challan.customerSnapshot?.phone || challan.customerSnapshot?.mobile || '';
        if (!customerPhone) {
            alert('Customer phone number not found!');
            return;
        }

        const message = `Assalam-o-Alaikum, here is your Delivery Challan ${challan.number}.\n\n(Note: Download PDF from our system and send as attachment).`;
        const encodedMessage = encodeURIComponent(message);
        let phone = customerPhone.replace(/[^0-9]/g, '');
        if (phone.startsWith('0')) phone = '92' + phone.substring(1);

        window.open(`https://wa.me/${phone}?text=${encodedMessage}`, '_blank');
    };

    const filteredChallans = challans.filter(c =>
        c.number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.customerSnapshot?.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-4 bg-light min-vh-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="h3 fw-bold text-dark mb-1">Delivery Challans</h1>
                    <p className="text-muted small mb-0">Manage your shipments and logistics records</p>
                </div>
                {hasPermission('delivery_challans', 'create') && (
                    <button
                        className="btn btn-primary d-flex align-items-center gap-2 px-4 shadow-sm"
                        onClick={() => window.location.href = '/delivery-challans/create'}
                    >
                        <PlusCircle size={18} />
                        <span>Create New Challan</span>
                    </button>
                )}
            </div>

            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                <div className="card-header bg-white border-0 p-4">
                    <div className="row g-3">
                        <div className="col-md-6">
                            <div className="input-group bg-light rounded-3 border-0 px-2">
                                <span className="input-group-text bg-transparent border-0 text-muted">
                                    <Search size={18} />
                                </span>
                                <input
                                    type="text"
                                    className="form-control bg-transparent border-0 py-2 shadow-none"
                                    placeholder="Search by challan # or customer..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-6 text-md-end">
                            <button className="btn btn-outline-secondary border-light bg-light text-dark d-inline-flex align-items-center gap-2 px-3 shadow-none">
                                <Filter size={16} />
                                <span>Filter</span>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light">
                                <tr>
                                    <th className="ps-4 py-3 text-muted small fw-bold text-uppercase">Challan #</th>
                                    <th className="py-3 text-muted small fw-bold text-uppercase">Customer</th>
                                    <th className="py-3 text-muted small fw-bold text-uppercase">Items</th>
                                    <th className="py-3 text-muted small fw-bold text-uppercase">Date</th>
                                    <th className="py-3 text-muted small fw-bold text-uppercase">Status</th>
                                    <th className="pe-4 py-3 text-muted small fw-bold text-uppercase text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {isLoading ? (
                                    <tr><td colSpan="6" className="text-center py-5 text-muted small">Loading records...</td></tr>
                                ) : filteredChallans.length === 0 ? (
                                    <tr><td colSpan="6" className="text-center py-5 text-muted small">No delivery challans found.</td></tr>
                                ) : (
                                    filteredChallans.map((challan) => (
                                        <tr key={challan.id} className="border-bottom">
                                            <td className="ps-4">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="bg-primary bg-opacity-10 p-2 rounded-circle">
                                                        <Truck size={16} className="text-primary" />
                                                    </div>
                                                    <span className="fw-bold text-dark">{challan.number}</span>
                                                </div>
                                            </td>
                                            <td>
                                                <div className="fw-semibold text-dark">{challan.customerSnapshot?.name || 'Walk-in Customer'}</div>
                                                <div className="text-muted small">{challan.customerSnapshot?.email || 'No Email'}</div>
                                            </td>
                                            <td>
                                                <span className="badge bg-light text-dark border">{challan.items?.length || 0} Items</span>
                                            </td>
                                            <td>
                                                <div className="small text-dark">{new Date(challan.invoiceDate).toLocaleDateString()}</div>
                                            </td>
                                            <td>
                                                <span className={`badge rounded-pill px-3 py-2 ${challan.status === 'delivered' ? 'bg-success bg-opacity-10 text-success' :
                                                    challan.status === 'shipped' ? 'bg-primary bg-opacity-10 text-primary' :
                                                        'bg-secondary bg-opacity-10 text-secondary'
                                                    }`}>
                                                    {challan.status?.toUpperCase() || 'DRAFT'}
                                                </span>
                                            </td>
                                            <td className="pe-4 text-end">
                                                <div className="d-flex justify-content-end gap-2">
                                                    <button
                                                        className="btn btn-sm btn-light border p-2 rounded-3 text-success"
                                                        onClick={() => handleWhatsApp(challan)}
                                                        title="Share on WhatsApp"
                                                    >
                                                        <MessageCircle size={16} />
                                                    </button>
                                                    <button
                                                        className="btn btn-sm btn-light border p-2 rounded-3 text-primary"
                                                        onClick={() => handleSendEmail(challan)}
                                                        disabled={sendingEmailId === challan.id}
                                                        title="Send via Email"
                                                    >
                                                        {sendingEmailId === challan.id ? (
                                                            <span className="spinner-border spinner-border-sm" role="status"></span>
                                                        ) : (
                                                            <Mail size={16} />
                                                        )}
                                                    </button>
                                                    <button
                                                        className="btn btn-sm btn-light border p-2 rounded-3 text-info"
                                                        onClick={() => window.location.href = `/delivery-challans/view?id=${challan.id}`}
                                                        title="View Challan"
                                                    >
                                                        <Eye size={16} />
                                                    </button>
                                                    <button
                                                        className="btn btn-sm btn-light border p-2 rounded-3 text-dark"
                                                        onClick={() => window.location.href = `/delivery-challans/create?id=${challan.id}`}
                                                        title="Edit Challan"
                                                    >
                                                        <Pencil size={16} />
                                                    </button>
                                                    <button
                                                        className="btn btn-sm btn-light border p-2 rounded-3 text-danger"
                                                        onClick={() => handleDelete(challan.id)}
                                                        title="Delete Challan"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="card-footer bg-white border-0 p-4">
                    <p className="text-muted small mb-0">Showing {filteredChallans.length} delivery challans</p>
                </div>
            </div>
        </div>
    );
};

export default DeliveryChallanList;
