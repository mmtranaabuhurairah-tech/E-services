import React, { useState, useEffect } from "react";
import { User, Mail, Shield, Lock, Save, Briefcase, Users, Key, Download } from "lucide-react";
import { fetchUserStats, updateUser, exportUserData } from "../services/api";

const UserProfile = () => {
    const [stats, setStats] = useState({ companies: 0, customers: 0 });
    const [user, setUser] = useState({ name: '', email: '', id: null });
    const [passData, setPassData] = useState({ password: '', confirmPassword: '' });
    const [message, setMessage] = useState({ type: '', text: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Load local user data
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            const { data } = await fetchUserStats();
            setStats(data);
        } catch (error) {
            console.error("Failed to load stats", error);
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        if (passData.password !== passData.confirmPassword) {
            setMessage({ type: 'danger', text: 'Passwords do not match!' });
            return;
        }
        setLoading(true);
        try {
            // Reuse updateUser API, but typically profile update should be separate if strict
            await updateUser(user.id, { password: passData.password });
            setMessage({ type: 'success', text: 'Password updated successfully!' });
            setPassData({ password: '', confirmPassword: '' });
        } catch (error) {
            setMessage({ type: 'danger', text: error.response?.data?.message || 'Failed to update user' });
        } finally {
            setLoading(false);
        }
    };

    const handleExport = async () => {
        try {
            setLoading(true);
            const response = await exportUserData();
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'E_Services_Backup.xlsx');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error("Export failed", error);
            setMessage({ type: 'danger', text: 'Failed to export data' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="fw-bold text-dark d-flex align-items-center gap-2 mb-1">
                        <User className="text-primary" /> My Profile
                    </h3>
                    <p className="text-muted mb-0">Manage your account settings and view overview.</p>
                </div>
                <button
                    onClick={handleExport}
                    className="btn btn-dark d-flex align-items-center gap-2 px-4 py-2 shadow-sm rounded-3"
                    disabled={loading}
                >
                    <Download size={18} />
                    {loading ? 'Exporting...' : 'Export All Data (Excel)'}
                </button>
            </div>

            {/* Stats Cards */}
            <div className="row g-4 mb-4">
                <div className="col-md-6 col-lg-3">
                    <div className="card border-0 shadow-sm p-3 h-100">
                        <div className="d-flex align-items-center gap-3">
                            <div className="rounded-circle bg-primary bg-opacity-10 p-3 text-primary">
                                <Briefcase size={24} />
                            </div>
                            <div>
                                <div className="text-muted small fw-bold text-uppercase">Total Companies</div>
                                <div className="h3 fw-bold mb-0 text-dark">{stats.companies}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-lg-3">
                    <div className="card border-0 shadow-sm p-3 h-100">
                        <div className="d-flex align-items-center gap-3">
                            <div className="rounded-circle bg-success bg-opacity-10 p-3 text-success">
                                <Users size={24} />
                            </div>
                            <div>
                                <div className="text-muted small fw-bold text-uppercase">Total Customers</div>
                                <div className="h3 fw-bold mb-0 text-dark">{stats.customers}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-lg-3">
                    <div className="card border-0 shadow-sm p-3 h-100">
                        <div className="d-flex align-items-center gap-3">
                            <div className="rounded-circle bg-info bg-opacity-10 p-3 text-info">
                                <span className="fw-bold fs-4">₨</span>
                            </div>
                            <div>
                                <div className="text-muted small fw-bold text-uppercase">Total Revenue</div>
                                <div className="h4 fw-bold mb-0 text-dark">
                                    {stats.totalRevenue ? stats.totalRevenue.toLocaleString() : '0'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-lg-3">
                    <div className="card border-0 shadow-sm p-3 h-100">
                        <div className="d-flex align-items-center gap-3">
                            <div className="rounded-circle bg-danger bg-opacity-10 p-3 text-danger">
                                <span className="fw-bold fs-4">₨</span>
                            </div>
                            <div>
                                <div className="text-muted small fw-bold text-uppercase">Outstanding (Depth)</div>
                                <div className="h4 fw-bold mb-0 text-danger">
                                    {stats.outstandingAmount ? stats.outstandingAmount.toLocaleString() : '0'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4">
                {/* Profile Info */}
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm">
                        <div className="card-header bg-white py-3 border-bottom-0">
                            <h5 className="fw-bold mb-0">Personal Information</h5>
                        </div>
                        <div className="card-body">
                            <div className="mb-3">
                                <label className="form-label text-muted small">Full Name</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-0"><User size={18} /></span>
                                    <input type="text" className="form-control bg-light border-0" value={user.name} disabled />
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-muted small">Email Address</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-0"><Mail size={18} /></span>
                                    <input type="email" className="form-control bg-light border-0" value={user.email} disabled />
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-muted small">Role</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-0"><Shield size={18} /></span>
                                    <input type="text" className="form-control bg-light border-0" value="Administrator" disabled />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Change Password */}
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm">
                        <div className="card-header bg-white py-3 border-bottom-0">
                            <h5 className="fw-bold mb-0">Security</h5>
                        </div>
                        <div className="card-body">
                            {message.text && (
                                <div className={`alert alert-${message.type} py-2 d-flex align-items-center gap-2 small`}>
                                    {message.type === 'success' ? <Shield size={16} /> : <Lock size={16} />}
                                    {message.text}
                                </div>
                            )}
                            <form onSubmit={handlePasswordChange}>
                                <div className="mb-3">
                                    <label className="form-label text-muted small">New Password</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-white"><Key size={18} /></span>
                                        <input
                                            type="password"
                                            className="form-control"
                                            placeholder="Min 6 characters"
                                            minLength={6}
                                            required
                                            value={passData.password}
                                            onChange={e => setPassData({ ...passData, password: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <label className="form-label text-muted small">Confirm Password</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-white"><Key size={18} /></span>
                                        <input
                                            type="password"
                                            className="form-control"
                                            placeholder="Re-enter password"
                                            required
                                            value={passData.confirmPassword}
                                            onChange={e => setPassData({ ...passData, confirmPassword: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                                    {loading ? 'Updating...' : 'Change Password'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
