import React, { useState, useEffect } from "react";
import { User, Mail, Shield, Plus, Search, MoreVertical, Edit2, Trash2, X, Key } from "lucide-react";
import { fetchUsers, deleteUser } from "../../services/api";
import { hasPermission } from "../../utils/permissions";

const UserList = ({ onEdit, onAdd }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [openDropdownId, setOpenDropdownId] = useState(null);

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        try {
            const { data } = await fetchUsers();
            // Sort: SUPER_ADMIN first, then ADMIN, then USER, then by date
            const rolePriority = { 'SUPER_ADMIN': 3, 'ADMIN': 2, 'USER': 1 };
            const sortedData = data.sort((a, b) => {
                const priorityDiff = (rolePriority[b.role] || 0) - (rolePriority[a.role] || 0);
                if (priorityDiff !== 0) return priorityDiff;
                return new Date(b.createdAt) - new Date(a.createdAt);
            });
            setUsers(sortedData);
        } catch (error) {
            console.error("Error fetching users:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            try {
                await deleteUser(id);
                setUsers(users.filter((u) => u.id !== id));
            } catch (error) {
                alert("Failed to delete user");
            }
        }
    };

    const filteredUsers = users.filter(
        (u) =>
            (u.name?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
            (u.email?.toLowerCase() || "").includes(searchTerm.toLowerCase())
    );

    return (
        <div className="card border-0 shadow-sm">
            <div className="card-header bg-white py-3 border-0">
                <div className="row align-items-center g-3">
                    <div className="col-md-6">
                        <h4 className="fw-bold mb-0 d-flex align-items-center">
                            <Shield className="text-primary me-2" size={24} />
                            User Management
                        </h4>
                    </div>
                    <div className="col-md-6 d-flex justify-content-md-end gap-2">
                        <div className="input-group" style={{ maxWidth: '300px' }}>
                            <span className="input-group-text bg-white border-end-0">
                                <Search size={18} className="text-muted" />
                            </span>
                            <input
                                type="text"
                                className="form-control border-start-0"
                                placeholder="Search users..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        {hasPermission('users', 'create') && (
                            <button className="btn btn-primary d-flex align-items-center gap-2 px-4 shadow-sm" onClick={onAdd}>
                                <Plus size={18} /> Add User
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="card-body p-0">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="bg-light">
                            <tr>
                                <th className="ps-4 py-3">User</th>
                                <th className="py-3">Email</th>
                                <th className="py-3">Role</th>
                                <th className="py-3">Assigned Companies</th>
                                <th className="py-3 text-end pe-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-5">
                                        <div className="spinner-border text-primary" role="status">
                                            <span className="visually-hidden">Loading...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : filteredUsers.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-5">
                                        <div className="text-muted">
                                            <User size={48} className="mb-2 opacity-25" />
                                            <p className="mb-0">No users found</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredUsers.map((user) => (
                                    <tr key={user.id} className="user-row">
                                        <td className="ps-4 py-3">
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="rounded-circle bg-primary bg-opacity-10 p-2 text-primary d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                                                    <User size={20} />
                                                </div>
                                                <span className="fw-semibold text-dark">{user.name}</span>
                                            </div>
                                        </td>
                                        <td className="py-3">
                                            <div className="d-flex align-items-center gap-2 text-muted">
                                                <Mail size={16} />
                                                {user.email}
                                            </div>
                                        </td>
                                        <td className="py-3">
                                            <span className={`badge ${user.role === 'SUPER_ADMIN' ? 'bg-danger' :
                                                user.role === 'ADMIN' ? 'bg-warning text-dark' :
                                                    'bg-secondary'
                                                } px-3 py-2`}>
                                                {user.role === 'SUPER_ADMIN' && '👑 '}
                                                {user.role === 'ADMIN' && '👨‍💼 '}
                                                {user.role === 'USER' && '👤 '}
                                                {user.role || 'USER'}
                                            </span>
                                        </td>
                                        <td className="py-3">
                                            <div className="d-flex flex-wrap gap-1">
                                                {user.role === 'SUPER_ADMIN' ? (
                                                    <span className="badge bg-dark rounded-pill" style={{ fontSize: '0.65rem' }}>ALL ACCESS</span>
                                                ) : (() => {
                                                    const perms = typeof user.permissions === 'string' ?
                                                        JSON.parse(user.permissions || '{}') :
                                                        (user.permissions || {});

                                                    return perms.accessibleCompanies?.length > 0 ? (
                                                        <span className="badge bg-light text-dark border rounded-pill" style={{ fontSize: '0.65rem' }}>
                                                            {perms.accessibleCompanies.length} Business(es)
                                                        </span>
                                                    ) : (
                                                        <span className="text-muted small">None</span>
                                                    );
                                                })()}
                                            </div>
                                        </td>
                                        <td className="text-end pe-4 py-3">
                                            {/* Logic to hide actions: 
                                                - If I am ADMIN, I cannot touch SUPER_ADMIN or other ADMINs (except maybe myself, but this is a list)
                                                - If I am SUPER_ADMIN, I can touch everyone
                                            */}
                                            {(
                                                // If I am SUPER_ADMIN, show actions for everyone
                                                (localStorage.getItem('role') === 'SUPER_ADMIN') ||
                                                // If I am ADMIN, only show actions for USER
                                                (localStorage.getItem('role') === 'ADMIN' && user.role === 'USER')
                                            ) ? (
                                                <div className="dropdown d-inline-block">
                                                    <button
                                                        className="btn btn-sm btn-light rounded-circle p-2"
                                                        onClick={() => setOpenDropdownId(openDropdownId === user.id ? null : user.id)}
                                                    >
                                                        <MoreVertical size={16} />
                                                    </button>
                                                    {openDropdownId === user.id && (
                                                        <ul className="dropdown-menu dropdown-menu-end show shadow-lg border-0" style={{ position: 'absolute', right: 0, zIndex: 1000 }}>
                                                            {hasPermission('users', 'update') && (
                                                                <li>
                                                                    <button className="dropdown-item d-flex align-items-center gap-2 py-2" onClick={() => onEdit(user)}>
                                                                        <Edit2 size={14} className="text-primary" /> Edit User
                                                                    </button>
                                                                </li>
                                                            )}
                                                            {hasPermission('users', 'delete') && (
                                                                <>
                                                                    <li><hr className="dropdown-divider opacity-50" /></li>
                                                                    <li>
                                                                        <button className="dropdown-item d-flex align-items-center gap-2 py-2 text-danger" onClick={() => handleDelete(user.id)}>
                                                                            <Trash2 size={14} /> Delete User
                                                                        </button>
                                                                    </li>
                                                                </>
                                                            )}
                                                        </ul>
                                                    )}
                                                </div>
                                            ) : (
                                                <span className="text-muted small fst-italic">Protected</span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <style>{`
        .user-row { transition: background-color 0.2s; }
        .user-row:hover { background-color: rgba(var(--bs-primary-rgb), 0.02); }
      `}</style>
        </div>
    );
};

export default UserList;
