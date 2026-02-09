import React, { useState, useEffect } from 'react';
import UserList from './UserList';
import UserForm from './UserForm';

const UserCRUD = ({ initialView = 'list' }) => {
    const [view, setView] = useState(initialView); // 'list' or 'form'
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
            {view === 'list' ? (
                <UserList onAdd={handleAdd} onEdit={handleEdit} />
            ) : (
                <UserForm user={selectedUser} onCancel={() => setView('list')} onSuccess={handleSuccess} />
            )}
        </div>
    );
};

export default UserCRUD;
