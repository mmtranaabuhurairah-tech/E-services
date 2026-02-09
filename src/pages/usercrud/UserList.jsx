import React, { useState, useEffect } from "react";
import { User, Mail, Shield, Plus, Search, MoreVertical, Edit2, Trash2, X, Key } from "lucide-react";
import { fetchUsers, deleteUser } from "../../services/api";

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
            setUsers(data);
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
            u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            u.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="card border-0 shadow-sm animate-in fade-in duration-500">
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
                        <button className="btn btn-primary d-flex align-items-center gap-2 px-4 shadow-sm" onClick={onAdd}>
                            <Plus size={18} /> Add User
                        </button>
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
                                <th className="py-3">Created On</th>
                                <th className="py-3 text-end pe-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="4" className="text-center py-5">
                                        <div className="spinner-border text-primary" role="status">
                                            <span className="visually-hidden">Loading...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : filteredUsers.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="text-center py-5">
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
                                        <td className="py-3 text-muted">
                                            {new Date(user.createdAt).toLocaleDateString('en-GB')}
                                        </td>
                                        <td className="text-end pe-4 py-3">
                                            <div className="dropdown d-inline-block">
                                                <button
                                                    className="btn btn-sm btn-light rounded-circle p-2"
                                                    onClick={() => setOpenDropdownId(openDropdownId === user.id ? null : user.id)}
                                                >
                                                    <MoreVertical size={16} />
                                                </button>
                                                {openDropdownId === user.id && (
                                                    <ul className="dropdown-menu dropdown-menu-end show shadow-lg border-0 animate-in fade-in slide-in-from-top-2" style={{ position: 'absolute', right: 0, zIndex: 1000 }}>
                                                        <li>
                                                            <button className="dropdown-item d-flex align-items-center gap-2 py-2" onClick={() => onEdit(user)}>
                                                                <Edit2 size={14} className="text-primary" /> Edit User
                                                            </button>
                                                        </li>
                                                        <li><hr className="dropdown-divider opacity-50" /></li>
                                                        <li>
                                                            <button className="dropdown-item d-flex align-items-center gap-2 py-2 text-danger" onClick={() => handleDelete(user.id)}>
                                                                <Trash2 size={14} /> Delete User
                                                            </button>
                                                        </li>
                                                    </ul>
                                                )}
                                            </div>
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
