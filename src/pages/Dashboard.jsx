import React, { useState, useEffect } from "react";
import {
    LayoutDashboard,
    FileText,
    Users,
    Building2,
    TrendingUp,
    TrendingDown,
    Clock,
    ArrowRight,
    Search
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { fetchUserStats, fetchInvoices } from "../services/api";
import { hasPermission } from "../utils/permissions";

const Dashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        companies: 0,
        customers: 0,
        totalRevenue: 0,
        totalInvoiced: 0,
        outstandingAmount: 0
    });
    const [recentInvoices, setRecentInvoices] = useState([]);
    const [loading, setLoading] = useState(true);

    const [settings, setSettings] = useState({ theme: 'light', accentColor: '#3b82f6', glassmorphism: true });

    useEffect(() => {
        const loadSettings = () => {
            const saved = localStorage.getItem('app_settings');
            if (saved) setSettings(JSON.parse(saved));
        };
        loadSettings();
        window.addEventListener('settingsChanged', loadSettings);
        loadDashboardData();
        return () => window.removeEventListener('settingsChanged', loadSettings);
    }, []);

    const loadDashboardData = async () => {
        try {
            const [statsRes, invoicesRes] = await Promise.all([
                fetchUserStats(),
                fetchInvoices()
            ]);
            setStats(statsRes.data);
            const sorted = (invoicesRes.data || []).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            setRecentInvoices(sorted.slice(0, 5));
        } catch (error) {
            console.error("Failed to load dashboard data", error);
        } finally {
            setLoading(false);
        }
    };

    const StatCard = ({ title, value, icon: Icon, color }) => {
        const isPrimary = color === 'primary';
        return (
            <div className={`card border-0 shadow-sm transition-all h-100 ${settings.glassmorphism ? 'bg-white bg-opacity-50 backdrop-blur-md' : ''}`}>
                <div className="card-body p-3 d-flex align-items-center">
                    <div
                        className="p-3 rounded-3 me-3"
                        style={{
                            background: isPrimary ? `${settings.accentColor}15` : `rgba(var(--bs-${color}-rgb), 0.1)`,
                            color: isPrimary ? settings.accentColor : `var(--bs-${color})`
                        }}
                    >
                        <Icon size={24} />
                    </div>
                    <div>
                        <p className="text-muted small fw-semibold text-uppercase mb-1" style={{ fontSize: '0.75rem', letterSpacing: '0.5px' }}>{title}</p>
                        <h4 className="fw-bold mb-0">
                            {typeof value === 'number' ? value.toLocaleString() : value}
                        </h4>
                    </div>
                </div>
            </div>
        );
    };

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100">
                <div className="spinner-border" style={{ color: settings.accentColor }} role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid py-4 min-vh-100">
            {/* Greeting */}
            <div className="mb-4 d-flex justify-content-between align-items-center">
                <div>
                    <h2 className="fw-bold mb-1">Dashboard</h2>
                    <p className="text-muted small mb-0">Welcome back! Here's what's happening today.</p>
                </div>
                <div className="d-flex gap-2">
                    {hasPermission('invoices', 'create') && (
                        <Link
                            to="/invoices/create"
                            className="btn d-flex align-items-center gap-2 text-white shadow-sm px-4 py-2-5 rounded-3 fw-bold"
                            style={{ background: settings.accentColor }}
                        >
                            <FileText size={18} /> New Invoice
                        </Link>
                    )}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="row g-4 mb-4">
                {hasPermission('invoices', 'read') && (
                    <>
                        <div className="col-md-6 col-lg-4 col-xl">
                            <StatCard
                                title="Total Revenue"
                                value={`₨ ${stats.totalRevenue}`}
                                icon={TrendingUp}
                                color="success"
                            />
                        </div>
                        <div className="col-md-6 col-lg-4 col-xl">
                            <StatCard
                                title="Outstanding"
                                value={`₨ ${stats.outstandingAmount}`}
                                icon={TrendingDown}
                                color="danger"
                            />
                        </div>
                        <div className="col-md-6 col-lg-4 col-xl">
                            <StatCard
                                title="Total Invoiced"
                                value={`₨ ${stats.totalInvoiced}`}
                                icon={FileText}
                                color="primary"
                            />
                        </div>
                    </>
                )}
                {hasPermission('customers', 'read') && (
                    <div className="col-md-6 col-lg-4 col-xl">
                        <StatCard
                            title="Customers"
                            value={stats.customers}
                            icon={Users}
                            color="info"
                        />
                    </div>
                )}
                {hasPermission('companies', 'read') && (
                    <div className="col-md-6 col-lg-4 col-xl">
                        <StatCard
                            title="Companies"
                            value={stats.companies}
                            icon={Building2}
                            color="dark"
                        />
                    </div>
                )}
            </div>

            <div className="row g-4">
                {/* Recent Invoices */}
                <div className="col-lg-8">
                    <div className={`card shadow-sm border-0 h-100 ${settings.glassmorphism ? 'bg-white bg-opacity-50 backdrop-blur-md' : ''}`}>
                        <div className="card-header bg-transparent py-3 border-0 d-flex justify-content-between align-items-center">
                            <h5 className="fw-bold mb-0">Recent Invoices</h5>
                            {(hasPermission('invoices', 'read') || hasPermission('invoices', 'update') || hasPermission('invoices', 'delete')) && (
                                <Link to="/invoices/list" className="text-decoration-none small fw-semibold d-flex align-items-center gap-1" style={{ color: settings.accentColor }}>
                                    View All <ArrowRight size={14} />
                                </Link>
                            )}
                        </div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light text-muted small">
                                        <tr>
                                            <th className="px-4 py-3 border-0">Invoice #</th>
                                            <th className="py-3 border-0">Customer</th>
                                            <th className="py-3 border-0">Amount</th>
                                            <th className="py-3 border-0">Status</th>
                                            <th className="py-3 border-0">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentInvoices.length > 0 ? (
                                            recentInvoices.map((inv) => (
                                                <tr key={inv.id} className="cursor-pointer" onClick={() => navigate(`/invoices/view?id=${inv.id}`)}>
                                                    <td className="px-4 fw-medium">{inv.number}</td>
                                                    <td>
                                                        <div className="d-flex align-items-center gap-2">
                                                            <div className="rounded-circle p-2 text-white" style={{ width: 32, height: 32, background: settings.accentColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>
                                                                {inv.customerSnapshot?.name?.[0] || 'C'}
                                                            </div>
                                                            <span className="small">{inv.customerSnapshot?.name || 'Unknown'}</span>
                                                        </div>
                                                    </td>
                                                    <td className="fw-semibold">₨ {inv.totalAmount.toLocaleString()}</td>
                                                    <td>
                                                        <span className={`badge rounded-pill px-3 py-2 bg-${inv.status === 'Paid' ? 'success' : inv.status === 'Partial' ? 'warning' : 'danger'} bg-opacity-10 text-${inv.status === 'Paid' ? 'success' : inv.status === 'Partial' ? 'warning' : 'danger'}`}>
                                                            {inv.status}
                                                        </span>
                                                    </td>
                                                    <td className="text-muted small">
                                                        {new Date(inv.invoiceDate).toLocaleDateString()}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="5" className="text-center py-5 text-muted">
                                                    No invoices found. {hasPermission('invoices', 'create') && <Link to="/invoices/create" style={{ color: settings.accentColor }}>Create your first invoice</Link>}
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions / Tips */}
                <div className="col-lg-4">
                    <div className="card shadow-sm border-0 h-100 overflow-hidden position-relative text-white" style={{ background: settings.accentColor }}>
                        <div className="card-body p-4 position-relative z-1">
                            <h4 className="fw-bold mb-3">System Updates</h4>
                            <p className="opacity-75 mb-4">You can now export all your data in Excel format from your profile settings.</p>
                            <Link to="/profile" className="btn btn-light fw-bold px-4 py-2 rounded-3 shadow-sm" style={{ color: settings.accentColor }}>
                                Go to Profile
                            </Link>
                        </div>
                        {/* Abstract Decor */}
                        <div
                            className="position-absolute"
                            style={{
                                bottom: -20,
                                right: -20,
                                width: 150,
                                height: 150,
                                borderRadius: '50%',
                                border: '30px solid rgba(255,255,255,0.1)',
                                zIndex: 0
                            }}
                        />
                    </div>
                </div>
            </div>
            <style>{`
                .backdrop-blur-md { backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
                .py-2-5 { padding-top: 0.625rem; padding-bottom: 0.625rem; }
            `}</style>
        </div>
    );
};

export default Dashboard;