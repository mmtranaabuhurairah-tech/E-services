import { Navigate, useLocation } from 'react-router-dom';
import { hasPermission } from '../utils/permissions';
import { useEffect, useState } from 'react';
import { Shield } from 'lucide-react';

const ProtectedRoute = ({ children, allowedRoles = [], module, action = 'read' }) => {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('role') || 'USER';
    const [accessDenied, setAccessDenied] = useState(false);
    const location = useLocation();

    // Memoize the check to avoid unnecessary triggers
    const allowedRolesStr = JSON.stringify(allowedRoles);

    useEffect(() => {
        if (token) {
            const currentAllowedRoles = JSON.parse(allowedRolesStr);
            const roleAllowed = currentAllowedRoles.length === 0 || currentAllowedRoles.includes(userRole);

            let permissionAllowed = !module || hasPermission(module, action);
            if (module && action === 'read') {
                permissionAllowed = hasPermission(module, 'read') ||
                    hasPermission(module, 'update') ||
                    hasPermission(module, 'delete');
            }

            if (!roleAllowed || !permissionAllowed) {
                // Only alert once
                if (!accessDenied) {
                    alert(`Access Denied: You do not have permission to access ${module || 'this section'}.`);
                    setAccessDenied(true);
                }
            }
        }
    }, [token, userRole, module, action, allowedRolesStr, accessDenied]);

    if (!token) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (accessDenied) {
        return <Navigate to="/" replace />;
    }

    const roleAllowed = allowedRoles.length === 0 || allowedRoles.includes(userRole);

    // For 'read' action, we allow access if the user has ANY management permission (read, update, or delete)
    let permissionAllowed = !module || hasPermission(module, action);
    if (module && action === 'read') {
        permissionAllowed = hasPermission(module, 'read') ||
            hasPermission(module, 'update') ||
            hasPermission(module, 'delete');
    }

    if (!roleAllowed || !permissionAllowed) {
        return (
            <div className="d-flex align-items-center justify-content-center h-100" style={{ minHeight: '300px' }}>
                <div className="text-center p-5">
                    <div className="text-danger mb-3">
                        <Shield size={48} />
                    </div>
                    <h4>Access Denied</h4>
                    <p className="text-muted">You do not have permission to view this section.</p>
                </div>
            </div>
        );
    }

    return children;
};

export default ProtectedRoute;
