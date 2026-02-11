import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft, Send, CheckCircle } from 'lucide-react';
import { requestPasswordReset } from '../../services/api';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await requestPasswordReset(email);
            setSubmitted(true);
            // Optionally redirect after a delay
            setTimeout(() => {
                navigate('/reset-password', { state: { email } });
            }, 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send reset code');
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light p-3">
                <div className="card shadow-lg border-0 p-4 text-center animate-in zoom-in duration-300" style={{ maxWidth: '450px' }}>
                    <div className="mb-4 d-flex justify-content-center">
                        <div className="bg-success bg-opacity-10 p-3 rounded-circle">
                            <CheckCircle size={48} className="text-success" />
                        </div>
                    </div>
                    <h2 className="fw-bold mb-3">Check your email</h2>
                    <p className="text-muted mb-4">
                        We've sent a 6-digit password reset code to <strong>{email}</strong>.
                        Please check your inbox and enter the code on the next page.
                    </p>
                    <div className="bg-light p-3 rounded-3 mb-4 small text-muted">
                        Redirecting to reset page in 3 seconds...
                    </div>
                    <Link to="/reset-password" state={{ email }} className="btn btn-primary w-100 py-2">
                        Enter Code Now
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light p-3">
            <div className="card shadow-lg border-0 p-4 animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ maxWidth: '450px', width: '100%' }}>
                <Link to="/login" className="text-muted d-flex align-items-center gap-1 mb-4 text-decoration-none small hover-text-primary">
                    <ArrowLeft size={16} /> Back to Login
                </Link>

                <h2 className="fw-bold mb-2">Forgot Password?</h2>
                <p className="text-muted mb-4 small">Enter your email address and we'll send you a 6-digit code to reset your password.</p>

                {error && <div className="alert alert-danger py-2 small border-0 shadow-sm mb-4">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="form-label small fw-semibold">Email Address</label>
                        <div className="input-group">
                            <span className="input-group-text bg-white border-end-0">
                                <Mail size={18} className="text-muted" />
                            </span>
                            <input
                                type="email"
                                className="form-control border-start-0"
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary w-100 py-2 shadow-sm d-flex align-items-center justify-content-center gap-2" disabled={loading}>
                        {loading ? (
                            <span className="spinner-border spinner-border-sm" role="status"></span>
                        ) : (
                            <>
                                <Send size={18} /> Send Reset Code
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ForgotPassword;
