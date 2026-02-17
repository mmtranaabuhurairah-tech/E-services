import React, { useState, useEffect } from "react";
import { User, Mail, Lock, Shield, ArrowLeft, Save, X, Eye, EyeOff } from "lucide-react";
import { createUser, updateUser } from "../../services/api";

const UserForm = ({ user, onCancel, onSuccess }) => {
    const isEdit = !!user;

    // Get current user role with fallback
    let currentUserRole = localStorage.getItem('role');
    if (!currentUserRole) {
        try {
            const userData = localStorage.getItem('user');
            if (userData) {
                const userObj = JSON.parse(userData);
                currentUserRole = userObj.role || 'USER';
                localStorage.setItem('role', currentUserRole);
            } else {
                currentUserRole = 'USER';
            }
        } catch (e) {
            currentUserRole = 'USER';
        }
    }

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phoneNumber: "",
        address: "",
        city: "",
        country: "",
        cnic: "",
        role: "USER", // Default role
        permissions: {
            companies: { create: true, read: true, update: true, delete: false },
            customers: { create: true, read: true, update: true, delete: false },
            invoices: { create: true, read: true, update: true, delete: false },
            sales_orders: { create: true, read: true, update: true, delete: false },
            quotations: { create: true, read: true, update: true, delete: false },
            payment_receipts: { create: true, read: true, update: true, delete: false },
            accessibleCompanies: [],
            accessibleCustomers: []
        }
    });
    const [showPassword, setShowPassword] = useState(false);
    const [companies, setCompanies] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // NEW: Fetch companies and customers for assignment
    useEffect(() => {
        const loadAssignmentData = async () => {
            if (currentUserRole === 'ADMIN' || currentUserRole === 'SUPER_ADMIN') {
                try {
                    const { fetchCompanies, fetchCustomers } = await import("../../services/api");
                    const [comps, custs] = await Promise.all([fetchCompanies(), fetchCustomers()]);
                    setCompanies(comps.data || []);
                    setCustomers(custs.data || []);
                } catch (err) {
                    console.error("Failed to load assignment data", err);
                }
            }
        };
        loadAssignmentData();
    }, [currentUserRole]);

    useEffect(() => {
        if (isEdit) {
            const initialPerms = typeof user.permissions === 'string' ?
                JSON.parse(user.permissions || '{}') :
                (user.permissions || {
                    companies: { create: true, read: true, update: true, delete: false },
                    customers: { create: true, read: true, update: true, delete: false },
                    invoices: { create: true, read: true, update: true, delete: false },
                    sales_orders: { create: true, read: true, update: true, delete: false },
                    quotations: { create: true, read: true, update: true, delete: false },
                    payment_receipts: { create: true, read: true, update: true, delete: false },
                    accessibleCompanies: [],
                    accessibleCustomers: []
                });

            setFormData({
                name: user.name || "",
                email: user.email || "",
                password: "",
                phoneNumber: user.phoneNumber || "",
                address: user.address || "",
                city: user.city || "",
                country: user.country || "",
                cnic: user.cnic || "",
                role: user.role || "USER",
                permissions: initialPerms
            });
        }
    }, [user, isEdit]);

    const validateForm = () => {
        // Relaxed validation for now to avoid blocking legitimate usage during dev/test
        // const phoneRegex = /^(\+92|0|92)[0-9]{10}$/;
        // if (formData.phoneNumber && !phoneRegex.test(formData.phoneNumber)) {
        //     setError('Invalid Phone Number. Use format: 03001234567');
        //     return false;
        // }

        // const cnicRegex = /^[0-9+]{5}-[0-9+]{7}-[0-9]{1}$|^[0-9]{13}$/;
        // if (formData.cnic && !cnicRegex.test(formData.cnic)) {
        //     setError('Invalid CNIC. Use format: 12345-1234567-1 or 13 digits');
        //     return false;
        // }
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
        <div className="card border-0 shadow-sm">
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

                        {/* Role Selection - Only for ADMIN and SUPER_ADMIN */}
                        {/* Role Selection - Only for ADMIN and SUPER_ADMIN */}
                        {(currentUserRole === 'ADMIN' || currentUserRole === 'SUPER_ADMIN') && (
                            <>
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold small">
                                        <Shield size={16} className="me-1" />
                                        User Role
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-white text-muted">
                                            <Shield size={18} />
                                        </span>
                                        <select
                                            className="form-select"
                                            value={formData.role}
                                            onChange={(e) => {
                                                const newRole = e.target.value;
                                                // Reset permissions based on role change if needed, or keep current
                                                setFormData({ ...formData, role: newRole });
                                            }}
                                            required
                                        >
                                            <option value="" disabled>Select Role</option>
                                            {currentUserRole === 'SUPER_ADMIN' && (
                                                <option value="SUPER_ADMIN">👑 SUPER ADMIN - Full Access</option>
                                            )}
                                            <option value="ADMIN">👨‍💼 ADMIN - Administrator</option>
                                            <option value="USER">👤 USER - Regular User</option>
                                        </select>
                                    </div>
                                    <div className="form-text small">
                                        {formData.role === 'USER' && '✓ Can manage invoices, customers, companies'}
                                        {formData.role === 'ADMIN' && '✓ USER permissions + Can manage users'}
                                        {formData.role === 'SUPER_ADMIN' && '✓ Full system access including user deletion'}
                                    </div>
                                    <div className="alert alert-info py-2 mt-2 border-0 small">
                                        <Shield size={14} className="me-1" />
                                        Update permissions in the <b>Permissions Tab</b> after saving.
                                    </div>
                                </div>
                            </>
                        )}

                        <div className="col-12">
                            <label className="form-label fw-semibold small">{isEdit ? "New Password (Optional)" : "Password"}</label>
                            <div className="input-group">
                                <span className="input-group-text bg-white text-muted">
                                    <Lock size={18} />
                                </span>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="form-control"
                                    placeholder={isEdit ? "Leave blank to keep current" : "Minimum 6 characters"}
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
