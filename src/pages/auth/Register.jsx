import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register, verifyOTP } from '../../services/api';
import { User, Mail, Lock, Phone, MapPin, Globe, CreditCard, ShieldCheck, RefreshCw } from 'lucide-react';

const Register = () => {
    const [step, setStep] = useState(1); // 1: Register, 2: OTP
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phoneNumber: '',
        address: '',
        city: '',
        country: '',
        cnic: '',
        role: 'user'
    });
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [resendLoading, setResendLoading] = useState(false);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validateForm = () => {
        // Phone Validation (Pakistan format e.g. 03001234567 or +923001234567)
        const phoneRegex = /^(\+92|0|92)[0-9]{10}$/;
        if (formData.phoneNumber && !phoneRegex.test(formData.phoneNumber)) {
            setError('Invalid Phone Number. Use format: 03001234567');
            return false;
        }

        // CNIC Validation (13 digits allowed, optional dashes handled if needed but mainly 13 digits)
        const cnicRegex = /^[0-9+]{5}-[0-9+]{7}-[0-9]{1}$|^[0-9]{13}$/;
        if (formData.cnic && !cnicRegex.test(formData.cnic)) {
            setError('Invalid CNIC. Use format: 12345-1234567-1 or 13 digits');
            return false;
        }

        return true;
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setLoading(true);
        setError('');
        try {
            const { data } = await register(formData);
            setMessage(data.message || 'OTP sent to your email.');
            setStep(2);
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    const handleResendOTP = async () => {
        setResendLoading(true);
        setMessage('');
        setError('');
        try {
            // Calling register again triggers the "User exists but not verified" logic in backend
            const { data } = await register(formData);
            setMessage('New OTP code has been sent to your email.');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to resend OTP');
        } finally {
            setResendLoading(false);
        }
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const { data } = await verifyOTP({ email: formData.email, otp });
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data));
            navigate('/');
            window.location.reload();
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid OTP');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light py-5">
            <div className="card shadow border-0 p-4" style={{ width: '500px', maxWidth: '95%' }}>
                <h2 className="text-center mb-4 fw-bold text-primary">
                    {step === 1 ? 'Create Account' : 'Verify Email'}
                </h2>

                {error && <div className="alert alert-danger small py-2">{error}</div>}
                {message && <div className="alert alert-success small py-2">{message}</div>}

                {step === 1 ? (
                    <form onSubmit={handleRegister}>
                        <div className="row g-3">
                            {/* Name */}
                            <div className="col-12">
                                <label className="form-label small fw-bold">Full Name</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-white"><User size={18} /></span>
                                    <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="col-12">
                                <label className="form-label small fw-bold">Email Address</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-white"><Mail size={18} /></span>
                                    <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
                                </div>
                            </div>

                            {/* Password */}
                            <div className="col-12">
                                <label className="form-label small fw-bold">Password</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-white"><Lock size={18} /></span>
                                    <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} required minLength="6" />
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="col-md-6">
                                <label className="form-label small fw-bold">Phone</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-white"><Phone size={18} /></span>
                                    <input type="text" name="phoneNumber" className="form-control" value={formData.phoneNumber} onChange={handleChange} placeholder="03001234567" />
                                </div>
                            </div>

                            {/* CNIC */}
                            <div className="col-md-6">
                                <label className="form-label small fw-bold">CNIC</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-white"><CreditCard size={18} /></span>
                                    <input type="text" name="cnic" className="form-control" value={formData.cnic} onChange={handleChange} placeholder="Optional" />
                                </div>
                            </div>

                            {/* Address */}
                            <div className="col-12">
                                <label className="form-label small fw-bold">Address</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-white"><MapPin size={18} /></span>
                                    <input type="text" name="address" className="form-control" value={formData.address} onChange={handleChange} />
                                </div>
                            </div>

                            {/* City & Country */}
                            <div className="col-md-6">
                                <label className="form-label small fw-bold">City</label>
                                <input type="text" name="city" className="form-control" value={formData.city} onChange={handleChange} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small fw-bold">Country</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-white"><Globe size={18} /></span>
                                    <input type="text" name="country" className="form-control" value={formData.country} onChange={handleChange} />
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary w-100 mt-4" disabled={loading}>
                            {loading ? 'Processing...' : 'Register & Get OTP'}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleVerify}>
                        <div className="text-center mb-4">
                            <ShieldCheck size={48} className="text-primary mb-3" />
                            <p className="text-muted small">
                                We have sent a verification code to <strong>{formData.email}</strong>.
                                Please enter it below to activate your account.
                            </p>
                        </div>

                        <div className="mb-4">
                            <label className="form-label small fw-bold">Verification Code (OTP)</label>
                            <input
                                type="text"
                                className="form-control text-center fw-bold fs-4 letter-spacing-2"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                placeholder="000000"
                                maxLength={6}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-success w-100 mb-3" disabled={loading}>
                            {loading ? 'Verifying...' : 'Verify & Login'}
                        </button>

                        <div className="d-flex justify-content-between align-items-center">
                            <button
                                type="button"
                                className="btn btn-link text-decoration-none text-muted small p-0"
                                onClick={() => setStep(1)}
                            >
                                ← Back to Register
                            </button>

                            <button
                                type="button"
                                className="btn btn-link text-decoration-none text-primary small p-0 fw-bold"
                                onClick={handleResendOTP}
                                disabled={resendLoading}
                            >
                                {resendLoading ? (
                                    <span>Sending...</span>
                                ) : (
                                    <>
                                        <RefreshCw size={14} className="me-1" /> Resend Code
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                )}

                <p className="mt-4 text-center small">
                    Already have an account? <Link to="/login" className="fw-bold text-primary text-decoration-none">Login here</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
