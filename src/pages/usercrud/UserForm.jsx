import React, { useState, useEffect } from "react";
import { User, Mail, Lock, Shield, ArrowLeft, Save, X, Eye, EyeOff } from "lucide-react";
import { createUser, updateUser } from "../../services/api";

const UserForm = ({ user, onCancel, onSuccess }) => {
    const isEdit = !!user;
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phoneNumber: "",
        address: "",
        city: "",
        country: "",
        cnic: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (isEdit) {
            setFormData({
                name: user.name || "",
                email: user.email || "",
                password: "",
                phoneNumber: user.phoneNumber || "",
                address: user.address || "",
                city: user.city || "",
                country: user.country || "",
                cnic: user.cnic || "",
            });
        }
    }, [user, isEdit]);

    const validateForm = () => {
        const phoneRegex = /^(\+92|0|92)[0-9]{10}$/;
        if (formData.phoneNumber && !phoneRegex.test(formData.phoneNumber)) {
            setError('Invalid Phone Number. Use format: 03001234567');
            return false;
        }

        const cnicRegex = /^[0-9+]{5}-[0-9+]{7}-[0-9]{1}$|^[0-9]{13}$/;
        if (formData.cnic && !cnicRegex.test(formData.cnic)) {
            setError('Invalid CNIC. Use format: 12345-1234567-1 or 13 digits');
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setLoading(true);
        setError("");

        try {
            if (isEdit) {
                await updateUser(user.id, formData);
            } else {
                await createUser(formData);
            }
            onSuccess();
        } catch (err) {
            setError(err.response?.data?.message || "Failed to save user");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card border-0 shadow-sm animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="card-header bg-white py-3 border-0">
                <div className="d-flex align-items-center gap-3">
                    <button className="btn btn-light rounded-circle p-2" onClick={onCancel}>
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h4 className="fw-bold mb-0">{isEdit ? "Edit User" : "Add New User"}</h4>
                        <p className="text-muted small mb-0">Fill in the details below to {isEdit ? "update" : "create"} the user account.</p>
                    </div>
                </div>
            </div>

            <div className="card-body p-4">
                {error && <div className="alert alert-danger d-flex align-items-center gap-2 mb-4 py-2 border-0 shadow-sm">
                    <X size={16} /> {error}
                </div>}

                <form onSubmit={handleSubmit}>
                    <div className="row g-4">
                        <div className="col-md-6">
                            <label className="form-label fw-semibold small">Full Name</label>
                            <div className="input-group">
                                <span className="input-group-text bg-white text-muted">
                                    <User size={18} />
                                </span>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g. John Doe"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold small">Email Address</label>
                            <div className="input-group">
                                <span className="input-group-text bg-white text-muted">
                                    <Mail size={18} />
                                </span>
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="john@example.com"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="col-md-6">
                            <label className="form-label fw-semibold small">Phone (Optional)</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="03001234567"
                                value={formData.phoneNumber}
                                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                            />
                        </div>

                        {/* CNIC */}
                        <div className="col-md-6">
                            <label className="form-label fw-semibold small">CNIC (Optional)</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="12345-1234567-1"
                                value={formData.cnic}
                                onChange={(e) => setFormData({ ...formData, cnic: e.target.value })}
                            />
                        </div>

                        {/* Address */}
                        <div className="col-12">
                            <label className="form-label fw-semibold small">Address (Optional)</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Street Address"
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            />
                        </div>

                        {/* City & Country */}
                        <div className="col-md-6">
                            <label className="form-label fw-semibold small">City (Optional)</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="City"
                                value={formData.city}
                                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-semibold small">Country (Optional)</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Country"
                                value={formData.country}
                                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                            />
                        </div>

                        <div className="col-12">
                            <label className="form-label fw-semibold small">{isEdit ? "New Password (Optional)" : "Password"}</label>
                            <div className="input-group">
                                <span className="input-group-text bg-white text-muted">
                                    <Lock size={18} />
                                </span>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="form-control"
                                    placeholder={isEdit ? "Leave black to keep current" : "Minimum 6 characters"}
                                    required={!isEdit}
                                    minLength={!isEdit ? 6 : undefined}
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                                <button
                                    className="input-group-text bg-white text-muted"
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className="col-12 mt-4">
                            <hr className="opacity-10 mb-4" />
                            <div className="d-flex justify-content-end gap-2">
                                <button type="button" className="btn btn-light px-4" onClick={onCancel} disabled={loading}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary px-5 shadow-sm d-flex align-items-center gap-2" disabled={loading}>
                                    {loading ? (
                                        <span className="spinner-border spinner-border-sm" role="status"></span>
                                    ) : (
                                        <>
                                            <Save size={18} /> {isEdit ? "Update User" : "Create User"}
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UserForm;
