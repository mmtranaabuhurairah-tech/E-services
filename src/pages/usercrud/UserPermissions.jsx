import React, { useState, useEffect } from "react";
import {
    User, Shield, Search, Plus, X, Lock, Check, Building2,
    Send, CreditCard, Eye, Edit2, Trash2, Settings, Users,
    ChevronDown, ChevronUp, CheckCircle2, Circle, ShoppingCart, ScrollText, DollarSign
} from "lucide-react";
import { fetchUsers, updateUser, fetchCompanies, fetchCustomers } from "../../services/api";
import { hasPermission } from "../../utils/permissions";

const UserPermissions = () => {
    const [users, setUsers] = useState([]);
    const [companies, setCompanies] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [updatingUserId, setUpdatingUserId] = useState(null);
    const [openCompanyDropdownId, setOpenCompanyDropdownId] = useState(null);
    const [openCustomerDropdownId, setOpenCustomerDropdownId] = useState(null);
    const [dropdownSearch, setDropdownSearch] = useState("");
    const [expandedUserId, setExpandedUserId] = useState(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [usersRes, companiesRes, customersRes] = await Promise.all([
                fetchUsers(),
                fetchCompanies(),
                fetchCustomers()
            ]);
            setUsers(usersRes.data || []);
            setCompanies(companiesRes.data || []);
            setCustomers(customersRes.data || []);
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    const modules = [
        { id: 'companies', label: 'Companies', icon: Building2, color: '#ff6b6b' },
        { id: 'customers', label: 'Customers', icon: User, color: '#4facfe' },
        { id: 'invoices', label: 'Invoices', icon: Send, color: '#6610f2' },
        { id: 'sales_orders', label: 'Sales Orders', icon: ShoppingCart, color: '#fbbf24' },
        { id: 'quotations', label: 'Quotations', icon: ScrollText, color: '#10b981' },
        { id: 'payment_receipts', label: 'Receipts', icon: DollarSign, color: '#3b82f6' },
        { id: 'users', label: 'User Management', icon: Users, color: '#f59e0b' }
    ];

    const actions = [
        { id: 'read', label: 'View', icon: Eye },
        { id: 'create', label: 'Create', icon: Plus },
        { id: 'update', label: 'Edit', icon: Edit2 },
        { id: 'delete', label: 'Delete', icon: Trash2 }
    ];

    const togglePermission = async (user, moduleId, actionId) => {
        setUpdatingUserId(user.id);
        const currentPerms = user.permissions || {};
        const modulePerms = currentPerms[moduleId] || { read: false, create: false, update: false, delete: false };

        const updatedPermissions = {
            ...currentPerms,
            [moduleId]: {
                ...modulePerms,
                [actionId]: !modulePerms[actionId]
            }
        };

        try {
            await updateUser(user.id, { permissions: updatedPermissions });
            setUsers(users.map(u => u.id === user.id ? { ...u, permissions: updatedPermissions } : u));
        } catch (error) {
            alert("Failed to update permissions");
        } finally {
            setUpdatingUserId(null);
        }
    };

    const toggleCompanyAccess = async (user, companyId) => {
        setUpdatingUserId(user.id);
        const currentPerms = user.permissions || {};
        let accessibleCompanies = currentPerms.accessibleCompanies || [];

        const companyIdInt = parseInt(companyId);
        if (accessibleCompanies.includes(companyIdInt)) {
            accessibleCompanies = accessibleCompanies.filter(id => id !== companyIdInt);
        } else {
            accessibleCompanies = [...accessibleCompanies, companyIdInt];
        }

        const updatedPermissions = {
            ...currentPerms,
            accessibleCompanies: accessibleCompanies
        };

        try {
            await updateUser(user.id, { permissions: updatedPermissions });
            setUsers(users.map(u => u.id === user.id ? { ...u, permissions: updatedPermissions } : u));
        } catch (error) {
            alert("Failed to update company access");
        } finally {
            setUpdatingUserId(null);
        }
    };

    const toggleCustomerAccess = async (user, customerId) => {
        setUpdatingUserId(user.id);
        const currentPerms = user.permissions || {};
        let accessibleCustomers = currentPerms.accessibleCustomers || [];

        const customerIdInt = parseInt(customerId);
        if (accessibleCustomers.includes(customerIdInt)) {
            accessibleCustomers = accessibleCustomers.filter(id => id !== customerIdInt);
        } else {
            accessibleCustomers = [...accessibleCustomers, customerIdInt];
        }

        const updatedPermissions = {
            ...currentPerms,
            accessibleCustomers: accessibleCustomers
        };

        try {
            await updateUser(user.id, { permissions: updatedPermissions });
            setUsers(users.map(u => u.id === user.id ? { ...u, permissions: updatedPermissions } : u));
        } catch (error) {
            alert("Failed to update customer access");
        } finally {
            setUpdatingUserId(null);
        }
    };

    const canManageUser = (targetUser) => {
        const myRole = localStorage.getItem('role');
        if (myRole === 'SUPER_ADMIN') return true;
        if (myRole === 'ADMIN' && targetUser.role === 'USER') return true;
        return false;
    };

    const filteredUsers = users.filter(
        (u) =>
            (u.name?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
            (u.email?.toLowerCase() || "").includes(searchTerm.toLowerCase())
    );

    return (
        <div className="card border-0 shadow-lg" style={{ borderRadius: '20px', backgroundColor: '#fcfcfc' }}>
            <div className="card-header bg-white py-4 px-4 border-0">
                <div className="row align-items-center g-3">
                    <div className="col-md-6">
                        <div className="d-flex align-items-center gap-3">
                            <div className="p-3 bg-primary bg-opacity-10 rounded-4">
                                <Shield size={28} className="text-primary" />
                            </div>
                            <div>
                                <h4 className="fw-bold mb-1 text-dark">Grant Permissions</h4>
                                <p className="text-muted small mb-0">Manage Granular CRUD Access & Business Assignments</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 d-flex justify-content-md-end">
                        <div className="input-group search-group" style={{ maxWidth: '400px' }}>
                            <span className="input-group-text bg-light border-0 ps-3">
                                <Search size={18} className="text-muted" />
                            </span>
                            <input
                                type="text"
                                className="form-control bg-light border-0 py-2"
                                placeholder="Find user by name or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="card-body p-0">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="bg-light">
                            <tr>
                                <th className="ps-4 py-3 border-0 text-uppercase x-small fw-bold text-muted tracking-wider">Staff Member</th>
                                <th className="py-3 border-0 text-uppercase x-small fw-bold text-muted tracking-wider text-center">Permission Matrix</th>
                                <th className="py-3 border-0 text-uppercase x-small fw-bold text-muted tracking-wider">Business Data Access</th>
                                <th className="pe-4 py-3 border-0 text-center"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="4" className="text-center py-5"><div className="spinner-border text-primary border-4" /></td></tr>
                            ) : filteredUsers.length === 0 ? (
                                <tr><td colSpan="4" className="text-center py-5 text-muted">No users found matching your search.</td></tr>
                            ) : (
                                filteredUsers.map((user) => (
                                    <React.Fragment key={user.id}>
                                        <tr className={`user-row ${expandedUserId === user.id ? 'active' : ''}`}>
                                            <td className="ps-4 py-4" style={{ minWidth: '220px' }}>
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="avatar-square bg-white border shadow-sm d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px', borderRadius: '14px' }}>
                                                        <User size={24} className="text-muted" />
                                                    </div>
                                                    <div>
                                                        <div className="fw-bold text-dark">{user.name}</div>
                                                        <div className="role-tag mt-1">{user.role || 'USER'}</div>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="py-3" style={{ minWidth: '380px' }}>
                                                <div className="d-flex justify-content-center gap-1">
                                                    {modules.map(mod => {
                                                        const perms = typeof user.permissions === 'string' ?
                                                            JSON.parse(user.permissions || '{}') :
                                                            (user.permissions || {});

                                                        const userModulePerms = perms[mod.id] || {};
                                                        const activeCount = Object.values(userModulePerms).filter(v => v === true).length;

                                                        return (
                                                            <div key={mod.id}
                                                                className={`perm-circle-group ${activeCount > 0 ? 'has-active' : ''}`}
                                                                title={`${mod.label}: ${activeCount} active`}>
                                                                <mod.icon size={16} />
                                                                <span className="count-dot">{activeCount}</span>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </td>

                                            <td className="py-3" style={{ minWidth: '300px' }}>
                                                <div className="d-flex flex-column gap-2">
                                                    {user.role === 'SUPER_ADMIN' ? (
                                                        <span className="badge bg-dark rounded-pill px-3 py-2 d-flex align-items-center gap-2 border border-dark border-opacity-25 w-auto align-self-start">
                                                            <Lock size={14} className="text-warning" /> <span className="x-small fw-bold">ALL BUSINESSES</span>
                                                        </span>
                                                    ) : (
                                                        <>
                                                            {/* Companies Section */}
                                                            <div className="d-flex flex-wrap gap-2 align-items-center">
                                                                <small className="text-muted fw-bold me-1" style={{ fontSize: '0.65rem', minWidth: '60px' }}>COMPANIES:</small>
                                                                {(() => {
                                                                    const perms = typeof user.permissions === 'string' ?
                                                                        JSON.parse(user.permissions || '{}') :
                                                                        (user.permissions || {});
                                                                    const accessibleCompanies = perms.accessibleCompanies || [];

                                                                    return (
                                                                        <>
                                                                            {accessibleCompanies.slice(0, 2).map(compId => {
                                                                                const comp = companies.find(c => c.id === compId);
                                                                                return comp ? (
                                                                                    <span key={compId} className="company-pill" title={comp.companyName}>
                                                                                        <Building2 size={10} className="text-primary opacity-75" />
                                                                                        <span style={{ maxWidth: '80px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                                                            {comp.companyName}
                                                                                        </span>
                                                                                        {canManageUser(user) && (
                                                                                            <X size={12} className="ms-1 pointer" onClick={() => toggleCompanyAccess(user, compId)} />
                                                                                        )}
                                                                                    </span>
                                                                                ) : null;
                                                                            })}
                                                                            {accessibleCompanies.length > 2 && (
                                                                                <span className="company-pill bg-light text-muted">+{accessibleCompanies.length - 2}</span>
                                                                            )}
                                                                        </>
                                                                    );
                                                                })()}
                                                                {canManageUser(user) && (
                                                                    <div className="position-relative">
                                                                        <button
                                                                            className="add-inline-btn"
                                                                            title="Assign Company"
                                                                            onClick={(e) => {
                                                                                e.stopPropagation();
                                                                                setOpenCompanyDropdownId(openCompanyDropdownId === user.id ? null : user.id);
                                                                                setOpenCustomerDropdownId(null);
                                                                                setDropdownSearch("");
                                                                            }}
                                                                        >
                                                                            <Plus size={14} />
                                                                        </button>
                                                                        {openCompanyDropdownId === user.id && (
                                                                            <div className="inline-dropdown shadow-lg border" onClick={(e) => e.stopPropagation()} style={{ right: 0, left: 'auto' }}>
                                                                                <div className="p-2 border-bottom bg-light">
                                                                                    <small className="fw-bold text-muted x-small">SELECT COMPANY</small>
                                                                                </div>
                                                                                <div className="p-2 border-bottom">
                                                                                    <input
                                                                                        type="text"
                                                                                        className="form-control form-control-sm border-0 bg-light"
                                                                                        placeholder="Search..."
                                                                                        onClick={(e) => e.stopPropagation()}
                                                                                        autoFocus
                                                                                        value={dropdownSearch}
                                                                                        onChange={(e) => setDropdownSearch(e.target.value)}
                                                                                    />
                                                                                </div>
                                                                                <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                                                                                    {companies
                                                                                        .filter(c => c.companyName.toLowerCase().includes(dropdownSearch.toLowerCase()))
                                                                                        .map(comp => (
                                                                                            <div key={comp.id} className="inline-dropdown-item" onClick={() => { toggleCompanyAccess(user, comp.id); setOpenCompanyDropdownId(null); }}>
                                                                                                <span>{comp.companyName}</span>
                                                                                                {(user.permissions?.accessibleCompanies || []).includes(comp.id) && <Check size={14} className="text-success" />}
                                                                                            </div>
                                                                                        ))}
                                                                                </div>
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                )}
                                                            </div>

                                                            {/* Customers Section */}
                                                            <div className="d-flex flex-wrap gap-2 align-items-center">
                                                                <small className="text-muted fw-bold me-1" style={{ fontSize: '0.65rem', minWidth: '60px' }}>CUSTOMERS:</small>
                                                                {(() => {
                                                                    const perms = typeof user.permissions === 'string' ?
                                                                        JSON.parse(user.permissions || '{}') :
                                                                        (user.permissions || {});
                                                                    const accessibleCustomers = perms.accessibleCustomers || [];

                                                                    return (
                                                                        <>
                                                                            {accessibleCustomers.slice(0, 3).map(custId => {
                                                                                const cust = customers.find(c => c.id === custId);
                                                                                return cust ? (
                                                                                    <span key={custId} className="company-pill" title={cust.name} style={{ borderColor: '#e0f2fe', color: '#0369a1' }}>
                                                                                        <User size={10} className="text-info opacity-75" />
                                                                                        <span style={{ maxWidth: '80px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                                                            {cust.name}
                                                                                        </span>
                                                                                        {canManageUser(user) && (
                                                                                            <X size={12} className="ms-1 pointer" onClick={() => toggleCustomerAccess(user, custId)} />
                                                                                        )}
                                                                                    </span>
                                                                                ) : null;
                                                                            })}
                                                                            {accessibleCustomers.length > 3 && (
                                                                                <span className="company-pill bg-light text-muted">+{accessibleCustomers.length - 3}</span>
                                                                            )}
                                                                        </>
                                                                    );
                                                                })()}
                                                                {canManageUser(user) && (
                                                                    <div className="position-relative">
                                                                        <button
                                                                            className="add-inline-btn"
                                                                            style={{ color: '#0ea5e9', borderColor: '#0ea5e9' }}
                                                                            title="Assign Customer"
                                                                            onClick={(e) => {
                                                                                e.stopPropagation();
                                                                                setOpenCustomerDropdownId(openCustomerDropdownId === user.id ? null : user.id);
                                                                                setOpenCompanyDropdownId(null);
                                                                                setDropdownSearch("");
                                                                            }}
                                                                        >
                                                                            <Plus size={14} />
                                                                        </button>
                                                                        {openCustomerDropdownId === user.id && (
                                                                            <div className="inline-dropdown shadow-lg border" onClick={(e) => e.stopPropagation()} style={{ right: 0, left: 'auto' }}>
                                                                                <div className="p-2 border-bottom bg-light">
                                                                                    <small className="fw-bold text-muted x-small">SELECT CUSTOMER</small>
                                                                                </div>
                                                                                <div className="p-2 border-bottom">
                                                                                    <input
                                                                                        type="text"
                                                                                        className="form-control form-control-sm border-0 bg-light"
                                                                                        placeholder="Search..."
                                                                                        onClick={(e) => e.stopPropagation()}
                                                                                        autoFocus
                                                                                        value={dropdownSearch}
                                                                                        onChange={(e) => setDropdownSearch(e.target.value)}
                                                                                    />
                                                                                </div>
                                                                                <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                                                                                    {customers
                                                                                        .filter(c => c.name.toLowerCase().includes(dropdownSearch.toLowerCase()))
                                                                                        .map(cust => (
                                                                                            <div key={cust.id} className="inline-dropdown-item" onClick={() => { toggleCustomerAccess(user, cust.id); setOpenCustomerDropdownId(null); }}>
                                                                                                <span>{cust.name}</span>
                                                                                                {(user.permissions?.accessibleCustomers || []).includes(cust.id) && <Check size={14} className="text-success" />}
                                                                                            </div>
                                                                                        ))}
                                                                                </div>
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </>
                                                    )}
                                                </div>
                                            </td>

                                            <td className="pe-4 text-center">
                                                {(
                                                    // SUPER_ADMIN can manage everyone
                                                    (localStorage.getItem('role') === 'SUPER_ADMIN') ||
                                                    // ADMIN can only manage USER
                                                    (localStorage.getItem('role') === 'ADMIN' && user.role === 'USER')
                                                ) ? (
                                                    <button
                                                        className={`btn p-2 rounded-circle transition-all ${expandedUserId === user.id ? 'btn-primary' : 'btn-light border shadow-xs'}`}
                                                        onClick={() => setExpandedUserId(expandedUserId === user.id ? null : user.id)}
                                                    >
                                                        {expandedUserId === user.id ? <ChevronUp size={20} /> : <Settings size={20} />}
                                                    </button>
                                                ) : (
                                                    <span className="text-muted small fst-italic">Protected</span>
                                                )}
                                            </td>
                                        </tr>

                                        {/* EXPANDED PERMISSION GRID */}
                                        {expandedUserId === user.id && (
                                            <tr className="expanded-row">
                                                <td colSpan="4" className="p-0 border-0">
                                                    <div className="perm-grid-container p-4 bg-white mx-4 mb-4 rounded-4 shadow-sm border">
                                                        <div className="row g-4">
                                                            {modules.map(mod => {
                                                                const perms = typeof user.permissions === 'string' ?
                                                                    JSON.parse(user.permissions || '{}') :
                                                                    (user.permissions || {});

                                                                return (
                                                                    <div className="col-md-6 col-lg-4 col-xl-2-4" key={mod.id}>
                                                                        <div className="mod-card border p-3 rounded-4 h-100">
                                                                            <div className="d-flex align-items-center gap-2 mb-3">
                                                                                <div className="p-2 rounded-3" style={{ backgroundColor: mod.color + '15', color: mod.color }}>
                                                                                    <mod.icon size={20} />
                                                                                </div>
                                                                                <span className="fw-bold text-dark">{mod.label}</span>
                                                                            </div>
                                                                            <div className="action-list d-flex flex-column gap-2">
                                                                                {actions.map(act => (
                                                                                    <div key={act.id}
                                                                                        className={`action-toggle-row ${perms[mod.id]?.[act.id] ? 'active' : ''}`}
                                                                                        onClick={() => togglePermission(user, mod.id, act.id)}>
                                                                                        <div className="d-flex align-items-center gap-2 flex-grow-1">
                                                                                            <act.icon size={14} className="opacity-75" />
                                                                                            <span>{act.label}</span>
                                                                                        </div>
                                                                                        {perms[mod.id]?.[act.id] ?
                                                                                            <CheckCircle2 size={18} className="text-primary" /> :
                                                                                            <Circle size={18} className="text-muted opacity-25" />
                                                                                        }
                                                                                    </div>
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                );
                                                            })}

                                                            {/* ADDITIONAL SPECIAL ACTIONS */}
                                                            <div className="col-md-6 col-lg-4 col-xl-2-4">
                                                                <div className="mod-card border p-3 rounded-4 h-100 bg-light bg-opacity-50">
                                                                    <div className="d-flex align-items-center gap-2 mb-3">
                                                                        <div className="p-2 rounded-3 bg-secondary bg-opacity-10 text-secondary">
                                                                            <Shield size={20} />
                                                                        </div>
                                                                        <span className="fw-bold text-dark">Special Actions</span>
                                                                    </div>
                                                                    {(() => {
                                                                        const perms = typeof user.permissions === 'string' ?
                                                                            JSON.parse(user.permissions || '{}') :
                                                                            (user.permissions || {});

                                                                        return (
                                                                            <div className="action-list d-flex flex-column gap-2">
                                                                                <div className={`action-toggle-row ${perms.send_invoice?.read ? 'active' : ''}`}
                                                                                    onClick={() => togglePermission(user, 'send_invoice', 'read')}>
                                                                                    <div className="d-flex align-items-center gap-2">
                                                                                        <Send size={14} /> Send Invoice
                                                                                    </div>
                                                                                    {perms.send_invoice?.read ? <CheckCircle2 size={18} className="text-primary" /> : <Circle size={18} className="opacity-25" />}
                                                                                </div>
                                                                                <div className={`action-toggle-row ${perms.record_payment?.read ? 'active' : ''}`}
                                                                                    onClick={() => togglePermission(user, 'record_payment', 'read')}>
                                                                                    <div className="d-flex align-items-center gap-2">
                                                                                        <CreditCard size={14} /> Record Payment
                                                                                    </div>
                                                                                    {perms.record_payment?.read ? <CheckCircle2 size={18} className="text-primary" /> : <Circle size={18} className="opacity-25" />}
                                                                                </div>
                                                                            </div>
                                                                        );
                                                                    })()}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </React.Fragment>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <style>{`
                .x-small { font-size: 0.7rem; }
                .tracking-wider { letter-spacing: 0.1em; }
                .role-tag { font-size: 0.65rem; font-weight: 800; color: #64748b; background: #f1f5f9; padding: 2px 8px; border-radius: 6px; display: inline-block; text-transform: uppercase; }
                .user-row { transition: all 0.2s; cursor: pointer; border-left: 4px solid transparent; }
                .user-row:hover { background-color: #f8fafc; }
                .user-row.active { background-color: #f1f5f9; border-left-color: #4facfe; }
                
                .perm-circle-group { position: relative; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: #f1f1f1; color: #94a3b8; transition: all 0.3s; }
                .perm-circle-group.has-active { background: #4facfe1a; color: #4facfe; transform: scale(1.1); }
                .count-dot { position: absolute; top: -5px; right: -5px; background: #6610f2; color: white; width: 16px; height: 16px; border-radius: 50%; font-size: 10px; display: flex; align-items: center; justify-content: center; font-weight: bold; border: 2px solid white; opacity: 0; }
                .perm-circle-group.has-active .count-dot { opacity: 1; }

                .company-pill { background: white; border: 1px solid #e2e8f0; color: #475569; padding: 4px 10px; border-radius: 20px; font-size: 0.75rem; font-weight: 600; display: flex; align-items: center; gap: 4px; box-shadow: 0 1px 2px rgba(0,0,0,0.05); }
                .add-inline-btn { width: 28px; height: 28px; border-radius: 50%; border: 1.5px dashed #4facfe; color: #4facfe; background: transparent; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
                .add-inline-btn:hover { background: #4facfe; color: white; border-style: solid; }

                .inline-dropdown { position: absolute; z-index: 1000; background: white; border-radius: 12px; width: 220px; margin-top: 5px; padding: 8px; }
                .inline-dropdown-item { padding: 8px 12px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: space-between; font-size: 0.85rem; font-weight: 500; }
                .inline-dropdown-item:hover { background: #f8fafc; }

                .action-toggle-row { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; border-radius: 10px; cursor: pointer; font-size: 0.82rem; font-weight: 600; color: #64748b; border: 1px solid transparent; transition: all 0.15s; }
                .action-toggle-row:hover { background: #f8fafc; border-color: #e2e8f0; }
                .action-toggle-row.active { background: #4facfe0a; color: #0f172a; border-color: #4facfe33; }
                
                .transition-all { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
                .col-xl-2-4 { flex: 0 0 auto; width: 20%; }
                @media (max-width: 1200px) { .col-xl-2-4 { width: 33.33%; } }
                @media (max-width: 768px) { .col-xl-2-4 { width: 50%; } }
            `}</style>
        </div>
    );
};

export default UserPermissions;
