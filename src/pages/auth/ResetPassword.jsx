import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Lock, Shield, ArrowLeft, Key, Check } from 'lucide-react';
import { resetPassword } from '../../services/api';

const ResetPassword = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: location.state?.email || '',
        otp: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        if (!formData.email) {
            // If they land here without an email (manual link), they should probably go back
            // but for now we let them type it.
        }
    }, [formData.email]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.newPassword !== formData.confirmPassword) {
            setMessage({ type: 'danger', text: 'Passwords do not match!' });
            return;
        }

        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            await resetPassword({
                email: formData.email,
                otp: formData.otp,
                newPassword: formData.newPassword
            });
            setSuccess(true);
            setTimeout(() => navigate('/login'), 4000);
        } catch (err) {
            setMessage({ type: 'danger', text: err.response?.data?.message || 'Failed to reset password' });
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light p-3">
                <div className="card shadow-lg border-0 p-4 text-center animate-in zoom-in duration-300" style={{ maxWidth: '450px' }}>
                    <div className="mb-4 d-flex justify-content-center">
                        <div className="bg-success text-white p-3 rounded-circle shadow-sm">
                            <Check size={48} />
                        </div>
                    </div>
                    <h2 className="fw-bold mb-3">Password Reset!</h2>
                    <p className="text-muted mb-4">
                        Your password has been successfully updated. You can now login with your new credentials.
                    </p>
                    <div className="bg-light p-3 rounded-3 mb-4 small text-muted">
                        Redirecting to login in 4 seconds...
                    </div>
                    <Link to="/login" className="btn btn-primary w-100 py-2">
                        Login Now
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light p-3">
            <div className="card shadow-lg border-0 p-4 animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ maxWidth: '450px', width: '100%' }}>
                <Link to="/forgot-password" size="small" className="text-muted d-flex align-items-center gap-1 mb-4 text-decoration-none small hover-text-primary">
                    <ArrowLeft size={16} /> Back
                </Link>

                <h2 className="fw-bold mb-2">Reset Password</h2>
                <p className="text-muted mb-4 small">Enter the 6-digit code sent to your email and your new password.</p>

                {message.text && <div className={`alert alert-${message.type} py-2 small border-0 shadow-sm mb-4`}>{message.text}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Email Address</label>
                        <input
                            type="email"
                            className="form-control bg-light"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                            placeholder="your@email.com"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Reset Code (OTP)</label>
                        <div className="input-group">
                            <span className="input-group-text bg-white border-end-0">
                                <Key size={18} className="text-muted" />
                            </span>
                            <input
                                type="text"
                                className="form-control border-start-0"
                                placeholder="Enter 6-digit code"
                                maxLength={6}
                                value={formData.otp}
                                onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-semibold">New Password</label>
                        <div className="input-group">
                            <span className="input-group-text bg-white border-end-0">
                                <Lock size={18} className="text-muted" />
                            </span>
                            <input
                                type="password"
                                className="form-control border-start-0"
                                placeholder="Min 6 characters"
                                minLength={6}
                                value={formData.newPassword}
                                onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="form-label small fw-semibold">Confirm New Password</label>
                        <div className="input-group">
                            <span className="input-group-text bg-white border-end-0">
                                <Lock size={18} className="text-muted" />
                            </span>
                            <input
                                type="password"
                                className="form-control border-start-0"
                                placeholder="Repeat new password"
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary w-100 py-2 shadow-sm d-flex align-items-center justify-content-center gap-2" disabled={loading}>
                        {loading ? (
                            <span className="spinner-border spinner-border-sm" role="status"></span>
                        ) : (
                            <>
                                <Shield size={18} /> Reset Password
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ResetPassword;
