# Role-Based Access Control (RBAC) System

## Overview
This system implements a complete Role-Based Access Control (RBAC) for the E-Services application with three distinct roles: **USER**, **ADMIN**, and **SUPER_ADMIN**.

---

## Roles & Permissions

### 1. USER
**Access Level:** Basic
- ✅ Can register, login, logout
- ✅ Can view and update own profile
- ✅ Can access user dashboard
- ✅ Can create and manage invoices
- ✅ Can manage companies and customers
- ❌ Cannot view or manage other users
- ❌ Cannot access admin features
- ❌ Cannot access system settings

### 2. ADMIN
**Access Level:** Elevated
- ✅ All USER permissions
- ✅ Can view all users (`GET /api/users`)
- ✅ Can create new users (`POST /api/users`)
- ✅ Can edit user details (`PUT /api/users/:id`)
- ✅ Can access user statistics
- ✅ Can export user data
- ✅ Can access admin dashboard
- ❌ Cannot delete users
- ❌ Cannot change user roles
- ❌ Cannot access SUPER_ADMIN features

### 3. SUPER_ADMIN
**Access Level:** Full System Access
- ✅ All ADMIN permissions
- ✅ Can delete any user including admins (`DELETE /api/users/:id`)
- ✅ Can change user roles
- ✅ Full access to all system APIs
- ✅ Can manage system settings
- ✅ Can access all dashboards

---

## Technical Implementation

### Backend (Node.js/Express)

#### 1. Role Constants
**File:** `backend/utils/roles.js`
```javascript
const ROLES = {
    USER: 'USER',
    ADMIN: 'ADMIN',
    SUPER_ADMIN: 'SUPER_ADMIN'
};
```

#### 2. User Model
**File:** `backend/models/User.js`
```javascript
role: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'USER',
    validate: {
        isIn: [['USER', 'ADMIN', 'SUPER_ADMIN']]
    }
}
```

#### 3. Authorization Middleware
**File:** `backend/middleware/authMiddleware.js`
```javascript
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: `User role ${req.user.role} is not authorized` 
            });
        }
        next();
    };
};
```

#### 4. Protected Routes Example
**File:** `backend/routes/userRoutes.js`
```javascript
const { protect, authorize } = require('../middleware/authMiddleware');
const ROLES = require('../utils/roles');

// Admin and Super Admin only
router.get('/stats', 
    protect, 
    authorize(ROLES.ADMIN, ROLES.SUPER_ADMIN), 
    getUserStats
);

// Super Admin only
router.delete('/:id', 
    protect, 
    authorize(ROLES.SUPER_ADMIN), 
    deleteUser
);
```

---

### Frontend (React)

#### 1. Role Constants
**File:** `src/utils/roles.js`
```javascript
export const ROLES = {
    USER: 'USER',
    ADMIN: 'ADMIN',
    SUPER_ADMIN: 'SUPER_ADMIN'
};
```

#### 2. Protected Route Component
**File:** `src/components/ProtectedRoute.jsx`
```javascript
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('role') || 'USER';

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
        return <Navigate to="/" replace />;
    }

    return children;
};
```

#### 3. Route Protection Usage
**File:** `src/components/Layout.jsx`
```javascript
<Route 
    path="/user/list" 
    element={
        <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.SUPER_ADMIN]}>
            <UserCRUD initialView="list" />
        </ProtectedRoute>
    } 
/>
```

#### 4. Conditional UI Rendering
**File:** `src/components/Sidebar.jsx`
```javascript
const userRole = localStorage.getItem('role') || 'USER';

{/* Only show Users section to ADMIN and SUPER_ADMIN */}
{(userRole === 'ADMIN' || userRole === 'SUPER_ADMIN') && (
    <SidebarItem icon={Shield} text="Users" expanded={expanded}>
        {/* User management links */}
    </SidebarItem>
)}
```

---

## API Endpoints & Role Access

| Endpoint | Method | USER | ADMIN | SUPER_ADMIN |
|----------|--------|------|-------|-------------|
| `/api/auth/login` | POST | ✅ | ✅ | ✅ |
| `/api/auth/register` | POST | ✅ | ✅ | ✅ |
| `/api/users` | GET | ❌ | ✅ | ✅ |
| `/api/users` | POST | ❌ | ✅ | ✅ |
| `/api/users/:id` | GET | ✅* | ✅ | ✅ |
| `/api/users/:id` | PUT | ✅* | ✅ | ✅ |
| `/api/users/:id` | DELETE | ❌ | ❌ | ✅ |
| `/api/users/stats` | GET | ❌ | ✅ | ✅ |
| `/api/users/export` | GET | ❌ | ✅ | ✅ |
| `/api/invoices/*` | ALL | ✅ | ✅ | ✅ |
| `/api/companies/*` | ALL | ✅ | ✅ | ✅ |
| `/api/customers/*` | ALL | ✅ | ✅ | ✅ |

*\* Users can only access their own profile*

---

## Example User Objects

### USER
```json
{
    "_id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "USER",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### ADMIN
```json
{
    "_id": 2,
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "ADMIN",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### SUPER_ADMIN
```json
{
    "_id": 3,
    "name": "Super Admin",
    "email": "superadmin@example.com",
    "role": "SUPER_ADMIN",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## Security Features

### Backend Security
1. **JWT Token Validation:** All protected routes require valid JWT
2. **Role Verification:** Middleware checks user role before granting access
3. **403 Forbidden:** Returns proper HTTP status for unauthorized access
4. **Database Validation:** Role field validated at model level

### Frontend Security
1. **Route Protection:** ProtectedRoute component blocks unauthorized access
2. **UI Hiding:** Admin features hidden from regular users
3. **Role Storage:** User role stored in localStorage after login
4. **Automatic Redirect:** Unauthorized users redirected to dashboard

---

## Testing the System

### 1. Create Different Role Users
```bash
# In your database, manually set user roles:
UPDATE Users SET role = 'ADMIN' WHERE email = 'admin@test.com';
UPDATE Users SET role = 'SUPER_ADMIN' WHERE email = 'superadmin@test.com';
```

### 2. Test Access Levels
- Login as USER → Should NOT see "Users" in sidebar
- Login as ADMIN → Should see "Users" section, can view/create users
- Login as SUPER_ADMIN → Full access including delete operations

### 3. Test API Protection
```bash
# Try accessing admin endpoint as USER (should fail with 403)
curl -H "Authorization: Bearer <USER_TOKEN>" http://localhost:5000/api/users

# Try deleting user as ADMIN (should fail with 403)
curl -X DELETE -H "Authorization: Bearer <ADMIN_TOKEN>" http://localhost:5000/api/users/1
```

---

## Migration Guide

To add role to existing users:
```sql
ALTER TABLE Users ADD COLUMN role VARCHAR(255) DEFAULT 'USER';
UPDATE Users SET role = 'USER' WHERE role IS NULL;
```

---

## Notes
- Default role for new registrations is **USER**
- Role changes must be done by SUPER_ADMIN
- Frontend checks are for UX only; backend enforces security
- Always validate roles on the backend for security
