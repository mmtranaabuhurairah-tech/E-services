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
    exportUserData
} = require('../controllers/userController');

const { protect } = require('../middleware/authMiddleware');

// Public routes for password reset (No protect middleware needed for request, but maybe yes? Usually public)
// Wait, protect is applied globally below. We need to move these above or use different router.
// Actually, requestPasswordReset is for forgot password (public). resetPassword is also public (with OTP).
// So they should be defined BEFORE router.use(protect).

router.post('/request-reset', requestPasswordReset);
router.post('/reset-password', resetPassword);

// Protect all routes below
router.use(protect);

router.get('/stats', getUserStats);
router.get('/export', exportUserData);

router.route('/')
    .get(getUsers)
    .post(createUser);

router.route('/:id')
    .get(getUserById)
    .put(updateUser)
    .delete(deleteUser);

module.exports = router;
