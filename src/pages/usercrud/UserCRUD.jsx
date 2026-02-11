import React, { useState, useEffect } from 'react';
import UserList from './UserList';
import UserForm from './UserForm';
import UserPermissions from './UserPermissions';
import { hasPermission } from '../../utils/permissions';

const UserCRUD = ({ initialView = 'list' }) => {
    const [view, setView] = useState(initialView); // 'list', 'form', or 'permissions'
    const [selectedUser, setSelectedUser] = useState(null);

    useEffect(() => {
        setView(initialView);
    }, [initialView]);

    const handleAdd = () => {
        setSelectedUser(null);
        setView('form');
    };

    const handleEdit = (user) => {
        setSelectedUser(user);
        setView('form');
    };

    const handleSuccess = () => {
        setView('list');
    };

    return (
        <div className="container-fluid py-4">
            {/* Tab Navigation */}
            <div className="d-flex gap-1 mb-4 bg-white p-1 rounded shadow-sm" style={{ width: 'fit-content' }}>
                <button
                    className={`btn btn-sm px-4 py-2 border-0 rounded-3 ${view === 'list' || view === 'form' ? 'bg-primary text-white' : 'text-muted'}`}
                    onClick={() => setView('list')}
                >
                    User Directory
                </button>
                {localStorage.getItem('role') === 'SUPER_ADMIN' && (
                    <button
                        className={`btn btn-sm px-4 py-2 border-0 rounded-3 ${view === 'permissions' ? 'bg-primary text-white' : 'text-muted'}`}
                        onClick={() => setView('permissions')}
                    >
                        Access Permissions
                    </button>
                )}
            </div>

            {view === 'list' ? (
                <UserList
                    onAdd={hasPermission('users', 'create') ? handleAdd : null}
                    onEdit={hasPermission('users', 'update') ? handleEdit : null}
                />
            ) : view === 'form' ? (
                <UserForm user={selectedUser} onCancel={() => setView('list')} onSuccess={handleSuccess} />
            ) : (
                <UserPermissions />
            )}
        </div>
    );
};

export default UserCRUD;
