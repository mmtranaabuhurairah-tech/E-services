import React, { useState, useEffect } from "react";
import { User, Mail, Shield, Lock, Save, Briefcase, Users, Key, Download, Phone, MapPin, Globe, CheckCircle } from "lucide-react";
import { fetchUserStats, updateUser, exportUserData, fetchUserById, requestProfileOTP, resetPassword } from "../services/api";
import { hasPermission } from "../utils/permissions";

const UserProfile = () => {
    const [stats, setStats] = useState({
        companies: 0,
        customers: 0,
        totalRevenue: 0,
        outstandingAmount: 0
    });
    const [user, setUser] = useState({
        name: '',
        email: '',
        id: null,
        phoneNumber: '',
        address: '',
        city: '',
        country: '',
        cnic: ''
    });
    const [passData, setPassData] = useState({ password: '', confirmPassword: '', otp: '' });
    const [message, setMessage] = useState({ type: '', text: '' });
    const [loading, setLoading] = useState(false);
    const [profileLoading, setProfileLoading] = useState(false);
    const [otpSent, setOtpSent] = useState(false);

    useEffect(() => {
        loadUserData();
        loadStats();
    }, []);

    const loadUserData = async () => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const parsed = JSON.parse(storedUser);
            try {
                const { data } = await fetchUserById(parsed._id || parsed.id);
                setUser(data);
            } catch (error) {
                setUser({
                    ...parsed,
                    id: parsed._id || parsed.id
                });
            }
        }
    };

    const loadStats = async () => {
        try {
            const { data } = await fetchUserStats();
            setStats(data);
        } catch (error) {
            console.error("Failed to load stats", error);
        }
    };

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setProfileLoading(true);
        setMessage({ type: '', text: '' });
        try {
            const { data } = await updateUser(user.id, user);
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
            localStorage.setItem('user', JSON.stringify(data));
        } catch (error) {
            setMessage({ type: 'danger', text: error.response?.data?.message || 'Failed to update profile' });
        } finally {
            setProfileLoading(false);
        }
    };

    const handleRequestOTP = async () => {
        setLoading(true);
        setMessage({ type: '', text: '' });
        try {
            await requestProfileOTP();
            setOtpSent(true);
            setMessage({ type: 'info', text: 'OTP has been sent to your email.' });
        } catch (error) {
            setMessage({ type: 'danger', text: error.response?.data?.message || 'Failed to send OTP' });
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        if (passData.password !== passData.confirmPassword) {
            setMessage({ type: 'danger', text: 'Passwords do not match!' });
            return;
        }
        if (!passData.otp) {
            setMessage({ type: 'danger', text: 'Please enter the OTP sent to your email.' });
            return;
        }

        setLoading(true);
        try {
            // We use the resetPassword API because it already handles OTP + Email + New Password
            await resetPassword({
                email: user.email,
                otp: passData.otp,
                newPassword: passData.password
            });
            setMessage({ type: 'success', text: 'Password updated successfully!' });
            setPassData({ password: '', confirmPassword: '', otp: '' });
            setOtpSent(false);
        } catch (error) {
            setMessage({ type: 'danger', text: error.response?.data?.message || 'Failed to update password' });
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
        <div className="container-fluid py-4 min-vh-100 animate-in fade-in duration-500">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="fw-bold text-dark d-flex align-items-center gap-2 mb-1">
                        <div className="bg-primary bg-opacity-10 p-2 rounded-3 text-primary">
                            <User size={24} />
                        </div>
                        My Profile
                    </h3>
                    <p className="text-muted mb-0">Manage your personal information and security settings.</p>
                </div>
                {hasPermission('invoices', 'read') && (
                    <button
                        onClick={handleExport}
                        className="btn btn-dark d-flex align-items-center gap-2 px-4 py-2 shadow-sm rounded-3"
                        disabled={loading}
                    >
                        <Download size={18} />
                        {loading ? 'Exporting...' : 'Export All Data (Excel)'}
                    </button>
                )}
            </div>

            {/* Stats Cards */}
            <div className="row g-4 mb-4">
                {[
                    { title: 'Companies', value: stats.companies, color: 'primary', icon: Briefcase },
                    { title: 'Customers', value: stats.customers, color: 'success', icon: Users },
                    { title: 'Revenue', value: `₨ ${stats.totalRevenue?.toLocaleString() || 0}`, color: 'info', icon: TrendingUp },
                    { title: 'Outstanding', value: `₨ ${stats.outstandingAmount?.toLocaleString() || 0}`, color: 'danger', icon: TrendingDown }
                ].map((stat, i) => (
                    <div key={i} className="col-md-6 col-lg-3">
                        <div className="card border-0 shadow-sm p-3 h-100 hover-bg-light transition-all">
                            <div className="d-flex align-items-center gap-3">
                                <div className={`rounded-3 bg-${stat.color} bg-opacity-10 p-3 text-${stat.color}`}>
                                    <stat.icon size={24} />
                                </div>
                                <div>
                                    <div className="text-muted small fw-bold text-uppercase">{stat.title}</div>
                                    <div className={`h4 fw-bold mb-0 text-${stat.color === 'danger' ? 'danger' : 'dark'}`}>{stat.value}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="row g-4">
                {/* Profile Info Form */}
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-header bg-white py-3 border-bottom-0">
                            <h5 className="fw-bold mb-0">Personal Information</h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleProfileUpdate}>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label text-muted small fw-bold">Full Name</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0"><User size={18} /></span>
                                            <input
                                                type="text"
                                                className="form-control bg-light border-0"
                                                value={user.name}
                                                onChange={e => setUser({ ...user, name: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label text-muted small fw-bold">Email Address</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0 text-muted"><Mail size={18} /></span>
                                            <input
                                                type="email"
                                                className="form-control bg-light border-0"
                                                value={user.email}
                                                disabled
                                                title="Email cannot be changed"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label text-muted small fw-bold">Phone Number</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0"><Phone size={18} /></span>
                                            <input
                                                type="text"
                                                className="form-control bg-light border-0"
                                                value={user.phoneNumber || ''}
                                                onChange={e => setUser({ ...user, phoneNumber: e.target.value })}
                                                placeholder="03001234567"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label text-muted small fw-bold">CNIC</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0 text-muted"><Shield size={18} /></span>
                                            <input
                                                type="text"
                                                className="form-control bg-light border-0"
                                                value={user.cnic || ''}
                                                onChange={e => setUser({ ...user, cnic: e.target.value })}
                                                placeholder="12345-1234567-1"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label text-muted small fw-bold">Address</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0"><MapPin size={18} /></span>
                                            <input
                                                type="text"
                                                className="form-control bg-light border-0"
                                                value={user.address || ''}
                                                onChange={e => setUser({ ...user, address: e.target.value })}
                                                placeholder="Street Address"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label text-muted small fw-bold">City</label>
                                        <input
                                            type="text"
                                            className="form-control bg-light border-0"
                                            value={user.city || ''}
                                            onChange={e => setUser({ ...user, city: e.target.value })}
                                            placeholder="City"
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label text-muted small fw-bold">Country</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0 text-muted"><Globe size={18} /></span>
                                            <input
                                                type="text"
                                                className="form-control bg-light border-0"
                                                value={user.country || ''}
                                                onChange={e => setUser({ ...user, country: e.target.value })}
                                                placeholder="Country"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <button type="submit" className="btn btn-primary px-4 py-2 d-flex align-items-center gap-2" disabled={profileLoading}>
                                        {profileLoading ? (
                                            <span className="spinner-border spinner-border-sm" role="status"></span>
                                        ) : (
                                            <>
                                                <Save size={18} /> Save Changes
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Security Sidebar */}
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-header bg-white py-3 border-bottom-0">
                            <h5 className="fw-bold mb-0">Security</h5>
                        </div>
                        <div className="card-body">
                            {message.text && (
                                <div className={`alert alert-${message.type} py-2 d-flex align-items-center gap-2 small animate-in fade-in`}>
                                    {message.type === 'success' ? <CheckCircle size={16} /> : <Lock size={16} />}
                                    {message.text}
                                </div>
                            )}
                            <form onSubmit={handlePasswordChange}>
                                {!otpSent ? (
                                    <div className="text-center py-3">
                                        <p className="small text-muted mb-4">To change your password, we'll send a 6-digit verification code to your email.</p>
                                        <button
                                            type="button"
                                            className="btn btn-primary w-100 py-2 d-flex align-items-center justify-content-center gap-2"
                                            onClick={handleRequestOTP}
                                            disabled={loading}
                                        >
                                            {loading ? <span className="spinner-border spinner-border-sm"></span> : <Mail size={18} />}
                                            Send Code to Email
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <div className="mb-3">
                                            <label className="form-label text-muted small fw-bold">Verification Code (OTP)</label>
                                            <input
                                                type="text"
                                                className="form-control text-center fw-bold letter-spacing-2"
                                                placeholder="000000"
                                                maxLength={6}
                                                required
                                                value={passData.otp}
                                                onChange={e => setPassData({ ...passData, otp: e.target.value })}
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label text-muted small fw-bold">New Password</label>
                                            <div className="input-group">
                                                <span className="input-group-text bg-white"><Key size={18} className="text-muted" /></span>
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
                                            <label className="form-label text-muted small fw-bold">Confirm New Password</label>
                                            <div className="input-group">
                                                <span className="input-group-text bg-white"><Key size={18} className="text-muted" /></span>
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
                                        <div className="d-flex gap-2">
                                            <button
                                                type="button"
                                                className="btn btn-light flex-fill"
                                                onClick={() => setOtpSent(false)}
                                            >
                                                Back
                                            </button>
                                            <button
                                                type="submit"
                                                className="btn btn-primary flex-fill py-2 fw-bold"
                                                disabled={loading}
                                            >
                                                {loading ? 'Updating...' : 'Update Password'}
                                            </button>
                                        </div>
                                    </>
                                )}
                            </form>
                        </div>
                    </div>

                    <div className="card border-0 shadow-sm bg-light">
                        <div className="card-body p-4 text-center">
                            <div className="bg-white rounded-circle d-inline-flex p-3 mb-3 shadow-sm text-primary">
                                <Shield size={32} />
                            </div>
                            <h6 className="fw-bold">Security Tip</h6>
                            <p className="small text-muted mb-0">Never share your OTP with anyone. Our support team will never ask for your code.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Helper icons for stats
const TrendingUp = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
);
const TrendingDown = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"></polyline><polyline points="16 17 22 17 22 11"></polyline></svg>
);

export default UserProfile;
