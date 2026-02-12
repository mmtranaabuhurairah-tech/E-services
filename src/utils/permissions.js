export const hasPermission = (module, action) => {
    try {
        const userStr = localStorage.getItem('user');
        if (!userStr) return false;

        const user = JSON.parse(userStr);
        let perms = user.permissions;

        // If permissions are stored as a string, parse them
        if (typeof perms === 'string') {
            try {
                perms = JSON.parse(perms);
            } catch (e) {
                console.error("Failed to parse permissions string", e);
                perms = {};
            }
        }

        // SUPER_ADMIN has full access always
        if (user.role === 'SUPER_ADMIN') return true;

        // ADMIN has full access to 'users' module (UI handles target restrictions)
        if (user.role === 'ADMIN' && module === 'users') return true;

        // Check if permissions exist for the specific module
        if (!perms || !perms[module]) {
            // Fallback: If it's a special action like send_invoice or record_payment
            // which only has 'read' permission in the state
            if ((module === 'send_invoice' || module === 'record_payment') && action === 'read') {
                return perms?.[module]?.read === true;
            }
            return false;
        }

        return perms[module][action] === true;
    } catch (e) {
        console.error("Permission check failed", e);
        return false;
    }
};
