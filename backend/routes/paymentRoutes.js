const express = require('express');
const router = express.flatten ? express.Router() : express.Router(); // Standard Express Router
const { addPayment, getPaymentsByInvoice } = require('../controllers/paymentController');

const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/', addPayment);
router.get('/:invoiceId', getPaymentsByInvoice);

module.exports = router;
