const express = require('express');
const router = express.Router();
const {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    getUserStats,
    requestPasswordReset,
    resetPassword,
    requestProfilePasswordChangeOTP,
    exportUserData
} = require('../controllers/userController');

const { protect, authorize } = require('../middleware/authMiddleware');
const ROLES = require('../utils/roles');

// Public routes for password reset
router.post('/request-reset', requestPasswordReset);
router.post('/reset-password', resetPassword);

// Protect all routes below
router.use(protect);

router.post('/profile/request-otp', requestProfilePasswordChangeOTP);

// High-level access (ADMIN and SUPER_ADMIN)
router.get('/stats', authorize(ROLES.ADMIN, ROLES.SUPER_ADMIN), getUserStats);
router.get('/export', authorize(ROLES.ADMIN, ROLES.SUPER_ADMIN), exportUserData);

router.route('/')
    .get(authorize(ROLES.ADMIN, ROLES.SUPER_ADMIN), getUsers)
    .post(authorize(ROLES.ADMIN, ROLES.SUPER_ADMIN), createUser);

router.route('/:id')
    .get(getUserById) // Users can view profile, admins can view all
    .put(updateUser)  // Users can update self, admins can update others
    .delete(authorize(ROLES.SUPER_ADMIN), deleteUser); // Only SUPER_ADMIN can delete

module.exports = router;
